import { createCanvas, loadImage } from "@napi-rs/canvas";
import { Colors } from "discord.js";

const CACHE_LIMIT = 200;
const FETCH_TIMEOUT_MS = 2000;
const MAX_BYTES = 4 * 1024 * 1024;
const SAMPLE_SIZE = 48;

const cache = new Map<string, number>();
const pending = new Map<string, Promise<number>>();
const sampleCanvas = createCanvas(SAMPLE_SIZE, SAMPLE_SIZE);
const sampleCtx = sampleCanvas.getContext("2d");

function remember(url: string, color: number): number {
	cache.set(url, color);
	if (cache.size > CACHE_LIMIT) {
		const oldest = cache.keys().next().value;
		if (oldest !== undefined) cache.delete(oldest);
	}
	return color;
}

function rgbToInt(r: number, g: number, b: number): number {
	return (
		((Math.round(r) & 0xff) << 16) |
		((Math.round(g) & 0xff) << 8) |
		(Math.round(b) & 0xff)
	);
}

function intToRgb(color: number): [number, number, number] {
	return [(color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
	const rn = r / 255;
	const gn = g / 255;
	const bn = b / 255;
	const max = Math.max(rn, gn, bn);
	const min = Math.min(rn, gn, bn);
	const l = (max + min) / 2;
	if (max === min) return [0, 0, l];
	const d = max - min;
	const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
	let h: number;
	if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
	else if (max === gn) h = ((bn - rn) / d + 2) / 6;
	else h = ((rn - gn) / d + 4) / 6;
	return [h, s, l];
}

function hslToInt(h: number, s: number, l: number): number {
	if (s === 0) {
		const v = l * 255;
		return rgbToInt(v, v, v);
	}
	const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
	const p = 2 * l - q;
	const hue = (t: number) => {
		let value = t;
		if (value < 0) value += 1;
		if (value > 1) value -= 1;
		if (value < 1 / 6) return p + (q - p) * 6 * value;
		if (value < 1 / 2) return q;
		if (value < 2 / 3) return p + (q - p) * (2 / 3 - value) * 6;
		return p;
	};
	return rgbToInt(hue(h + 1 / 3) * 255, hue(h) * 255, hue(h - 1 / 3) * 255);
}

function normalizeAccent(color: number): number {
	const [r, g, b] = intToRgb(color);
	const [h, s, l] = rgbToHsl(r, g, b);
	const sat = Math.min(0.85, Math.max(0.4, s));
	const light = Math.min(0.62, Math.max(0.44, l));
	return hslToInt(h, sat, light);
}

function clampByte(value: number): number {
	return Math.min(255, Math.max(0, Math.round(value)));
}

function dominantColor(data: Uint8ClampedArray): number {
	const buckets = new Map<
		number,
		{ count: number; r: number; g: number; b: number }
	>();

	for (let i = 0; i < data.length; i += 4) {
		const alpha = data[i + 3] ?? 0;
		if (alpha < 128) continue;
		const r = data[i] ?? 0;
		const g = data[i + 1] ?? 0;
		const b = data[i + 2] ?? 0;
		const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
		const bucket = buckets.get(key);
		if (bucket) {
			bucket.count++;
			bucket.r += r;
			bucket.g += g;
			bucket.b += b;
		} else {
			buckets.set(key, { count: 1, r, g, b });
		}
	}

	let colored: number | null = null;
	let coloredCount = 0;
	let fallback: number | null = null;
	let fallbackCount = 0;

	for (const bucket of buckets.values()) {
		const r = bucket.r / bucket.count;
		const g = bucket.g / bucket.count;
		const b = bucket.b / bucket.count;
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		const spread = max - min;

		if (bucket.count > fallbackCount && max > 24 && max < 240 && spread > 14) {
			fallbackCount = bucket.count;
			fallback = rgbToInt(clampByte(r), clampByte(g), clampByte(b));
		}

		if (spread < 30 || max < 40) continue;
		if (bucket.count > coloredCount) {
			coloredCount = bucket.count;
			colored = rgbToInt(clampByte(r), clampByte(g), clampByte(b));
		}
	}

	const chosen = colored ?? fallback;
	return chosen === null ? Colors.White : normalizeAccent(chosen);
}

async function extract(url: string): Promise<number> {
	const response = await fetch(url, {
		signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
		headers: { accept: "image/*" },
	});
	if (!response.ok) return Colors.White;
	const type = response.headers.get("content-type") ?? "";
	if (type && !type.startsWith("image/")) return Colors.White;
	const contentLength = Number(response.headers.get("content-length"));
	if (Number.isFinite(contentLength) && contentLength > MAX_BYTES) {
		await response.body?.cancel();
		return Colors.White;
	}
	const reader = response.body?.getReader();
	if (!reader) return Colors.White;
	const chunks: Uint8Array[] = [];
	let total = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			if (!value) continue;
			total += value.byteLength;
			if (total > MAX_BYTES) {
				await reader.cancel();
				return Colors.White;
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}
	if (total === 0) return Colors.White;
	const buffer = Buffer.concat(chunks, total);

	const image = await loadImage(buffer);
	sampleCtx.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
	sampleCtx.drawImage(image, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
	const data = sampleCtx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data;
	return dominantColor(data);
}

export async function artworkColor(
	url: string | null | undefined,
): Promise<number> {
	if (!url || !/^https?:\/\//i.test(url)) return Colors.White;
	const cached = cache.get(url);
	if (cached !== undefined) {
		cache.delete(url);
		cache.set(url, cached);
		return cached;
	}
	const running = pending.get(url);
	if (running) return running;

	const task = extract(url)
		.then((color) => remember(url, color))
		.catch(() => Colors.White)
		.finally(() => pending.delete(url));
	pending.set(url, task);
	return task;
}
