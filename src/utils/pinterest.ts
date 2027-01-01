/**
 * Pinterest search scraper.
 * Credits: The OpenUwU Project (assistant-chawn), github.com/OpenUwU/assistant-chawn
 * Adapted from src/utils/pinterest.ts in that project.
 */
import { randomBytes } from "node:crypto";
import {
	ButtonBuilder,
	ButtonStyle,
	Colors,
	type ContainerBuilder,
} from "discord.js";
import {
	ActionRow,
	baseContainer,
	MediaGallery,
	TextDisplay,
} from "@/utils/core/components";

const APP_VERSION = "9173c77";
const SEARCH_HANDLER = "www/search/[scope].js";
const HOSTS = [
	"www.pinterest.com",
	"in.pinterest.com",
	"uk.pinterest.com",
	"ca.pinterest.com",
	"au.pinterest.com",
	"de.pinterest.com",
	"fr.pinterest.com",
];
const USER_AGENTS = [
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
	"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
	"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
	"Mozilla/5.0 (X11; Linux x86_64; rv:127.0) Gecko/20100101 Firefox/127.0",
	"Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0",
	"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
];
const ACCEPT_LANGUAGES = [
	"en-US,en;q=0.9",
	"en-GB,en;q=0.9",
	"en-US,en;q=0.8,fr;q=0.6",
	"en-US,en;q=0.8,de;q=0.6",
];
const BROWSER_HEADERS: Record<string, string> = {
	Accept:
		"text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
	"Accept-Language": "en-US,en;q=0.9",
	"Upgrade-Insecure-Requests": "1",
	"Sec-Fetch-Dest": "document",
	"Sec-Fetch-Mode": "navigate",
	"Sec-Fetch-Site": "none",
	"Sec-Fetch-User": "?1",
};

const REQUEST_TIMEOUT_MS = 15_000;
const MIN_INTERVAL = 0.35;
const JITTER = 0.25;
const MAX_RETRIES = 4;
const SESSION_POOL_SIZE = 2;
const PAGE_SIZE = 25;

export class PinterestError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "PinterestError";
	}
}

export class PinterestRateLimited extends PinterestError {
	constructor(message: string) {
		super(message);
		this.name = "PinterestRateLimited";
	}
}

export interface PinterestPin {
	id: string | null;
	title: string;
	description: string;
	imageUrl: string;
	pinUrl: string | null;
}

interface PinterestSession {
	ua: string;
	host: string;
	csrf: string;
	lang: string;
	cookies: Map<string, string>;
}

function sleep(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function pickRandom<T>(items: readonly T[]): T {
	return items[Math.floor(Math.random() * items.length)] as T;
}

function parseRetryAfter(res: Response): number | null {
	const raw = res.headers.get("retry-after");
	if (!raw) return null;
	const value = Number(raw);
	return Number.isFinite(value) ? value : null;
}

async function cancelBody(res: Response): Promise<void> {
	try {
		await res.body?.cancel();
	} catch {
		// Response may already be consumed or closed.
	}
}

function normalizePin(pin: Record<string, any>): PinterestPin | null {
	const imagesRaw =
		pin.images && typeof pin.images === "object"
			? (pin.images as Record<string, any>)
			: {};

	let best: any = null;
	for (const size of ["orig", "736x", "564x", "474x", "236x"]) {
		const info = imagesRaw[size];
		if (info && typeof info === "object" && info.url) {
			best = info;
			break;
		}
	}
	if (!best) {
		for (const info of Object.values(imagesRaw)) {
			if (info && typeof info === "object" && info.url) {
				best = info;
				break;
			}
		}
	}

	const imageUrl: string | null =
		typeof best?.url === "string" ? best.url : null;
	if (!imageUrl) return null;

	const title = pin.title || pin.grid_title || pin.seo_alt_text || "";
	const description = pin.description || "";

	const id = pin.id !== undefined && pin.id !== null ? String(pin.id) : null;

	return {
		id,
		title: typeof title === "string" ? title.trim() : "",
		description: typeof description === "string" ? description.trim() : "",
		imageUrl,
		pinUrl: id
			? `https://www.pinterest.com/pin/${encodeURIComponent(id)}/`
			: null,
	};
}

class PinterestScraper {
	private readonly sessions: PinterestSession[] = [];
	private sessionRr = 0;
	private requestGateChain: Promise<void> = Promise.resolve();
	private paceChain: Promise<void> = Promise.resolve();
	private lastRequest = 0;
	private delay = MIN_INTERVAL;
	private cooldownUntil = 0;

	private async pace(): Promise<void> {
		const prev = this.paceChain;
		let release!: () => void;
		this.paceChain = new Promise<void>((resolve) => {
			release = resolve;
		});
		await prev;
		try {
			const now = Date.now() / 1000;
			const jitter = Math.random() * JITTER;
			const earliest = Math.max(
				this.lastRequest + this.delay + jitter,
				this.cooldownUntil,
			);
			const wait = earliest - now;
			if (wait > 0) await sleep(wait * 1000);
			this.lastRequest = Date.now() / 1000;
		} finally {
			release();
		}
	}

	private onSuccess(): void {
		this.delay = Math.max(MIN_INTERVAL, this.delay * 0.88);
	}

	private onRateLimit(retryAfter: number | null, attempt: number): void {
		this.delay = Math.min(Math.max(this.delay * 1.6, MIN_INTERVAL + 0.1), 4.0);
		const backoff = Math.min(1.2 * 2 ** attempt, 15.0);
		const wait =
			Math.max(retryAfter ?? 0, backoff) + 0.1 + Math.random() * 0.65;
		this.cooldownUntil = Math.max(this.cooldownUntil, Date.now() / 1000 + wait);
	}

	private async backoff(attempt: number): Promise<void> {
		const wait =
			Math.min(0.5 * 2 ** attempt, 8.0) + 0.05 + Math.random() * 0.35;
		await sleep(wait * 1000);
	}

	private absorbCookies(session: PinterestSession, res: Response): void {
		const headers = res.headers as Headers & {
			getSetCookie?: () => string[];
		};
		const lines =
			typeof headers.getSetCookie === "function"
				? headers.getSetCookie()
				: (() => {
						const raw = res.headers.get("set-cookie");
						return raw ? [raw] : [];
					})();
		for (const line of lines) {
			const first = line.split(";", 1)[0]?.trim();
			if (!first) continue;
			const eq = first.indexOf("=");
			if (eq <= 0) continue;
			const name = first.slice(0, eq).trim();
			const value = first.slice(eq + 1).trim();
			if (!name) continue;
			if (!value) session.cookies.delete(name);
			else session.cookies.set(name, value);
		}
	}

	private async fetchWithSession(
		session: PinterestSession,
		url: string,
		headers: Record<string, string>,
		redirects = 0,
	): Promise<Response> {
		const requestHeaders: Record<string, string> = { ...headers };
		if (session.cookies.size > 0) {
			requestHeaders.Cookie = [...session.cookies.entries()]
				.map(([name, value]) => `${name}=${value}`)
				.join("; ");
		}
		const res = await fetch(url, {
			method: "GET",
			headers: requestHeaders,
			redirect: "manual",
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});
		this.absorbCookies(session, res);
		if (res.status >= 300 && res.status < 400) {
			const location = res.headers.get("location");
			if (location && redirects < 5) {
				const next = new URL(location, url).toString();
				await cancelBody(res);
				return this.fetchWithSession(session, next, headers, redirects + 1);
			}
		}
		return res;
	}

	private browserHeaders(ua: string, lang: string): Record<string, string> {
		return { ...BROWSER_HEADERS, "User-Agent": ua, "Accept-Language": lang };
	}

	private async createSession(): Promise<PinterestSession> {
		let lastExc: unknown = null;
		for (let i = 0; i < 2; i++) {
			const ua = pickRandom(USER_AGENTS);
			const lang = pickRandom(ACCEPT_LANGUAGES);
			const host = pickRandom(HOSTS);
			const session: PinterestSession = {
				ua,
				host,
				csrf: "",
				lang,
				cookies: new Map(),
			};
			try {
				await this.pace();
				const home = await this.fetchWithSession(
					session,
					`https://${host}/`,
					this.browserHeaders(ua, lang),
				);
				if (home.status === 429) {
					this.onRateLimit(parseRetryAfter(home), 0);
					await cancelBody(home);
					continue;
				}
				await cancelBody(home);

				let csrf = session.cookies.get("csrftoken");
				if (!csrf) {
					await this.pace();
					const searchRes = await this.fetchWithSession(
						session,
						`https://${host}/search/pins/?q=aesthetic`,
						this.browserHeaders(ua, lang),
					);
					if (searchRes.status === 429) {
						this.onRateLimit(parseRetryAfter(searchRes), 0);
						await cancelBody(searchRes);
						continue;
					}
					await cancelBody(searchRes);
					csrf = session.cookies.get("csrftoken");
				}
				if (!csrf) {
					lastExc = new PinterestError(
						"Could not get the Pinterest csrftoken cookie",
					);
					continue;
				}
				session.csrf = csrf;
				return session;
			} catch (error) {
				lastExc = error;
			}
		}
		throw new PinterestError(
			`Failed to create a Pinterest session: ${lastExc instanceof Error ? lastExc.message : String(lastExc)}`,
		);
	}

	private async pickSession(): Promise<PinterestSession> {
		if (this.sessions.length < SESSION_POOL_SIZE) {
			const session = await this.createSession();
			this.sessions.push(session);
			return session;
		}
		const idx = this.sessionRr % this.sessions.length;
		this.sessionRr += 1;
		return this.sessions[idx] as PinterestSession;
	}

	private invalidateSession(session: PinterestSession | null): void {
		if (!session) return;
		const idx = this.sessions.indexOf(session);
		if (idx !== -1) this.sessions.splice(idx, 1);
	}

	private async withRequestGate<T>(fn: () => Promise<T>): Promise<T> {
		const prev = this.requestGateChain;
		let release!: () => void;
		this.requestGateChain = new Promise<void>((resolve) => {
			release = resolve;
		});
		await prev;
		try {
			return await fn();
		} finally {
			release();
		}
	}

	private apiHeaders(
		session: PinterestSession,
		host: string,
		sourceUrl: string,
	): Record<string, string> {
		return {
			"User-Agent": session.ua,
			Accept: "application/json, text/javascript, */*, q=0.01",
			"Accept-Language": session.lang,
			"X-Requested-With": "XMLHttpRequest",
			"X-Pinterest-AppState": "active",
			"X-CSRFToken": session.csrf,
			"X-Pinterest-Source-Url": sourceUrl,
			"X-Pinterest-PWS-Handler": SEARCH_HANDLER,
			"X-Pinterest-Accept-Early-Head": "1",
			"X-App-Version": APP_VERSION,
			Referer: `https://${host}${sourceUrl}`,
			Origin: `https://${host}`,
			"Sec-Fetch-Dest": "empty",
			"Sec-Fetch-Mode": "cors",
			"Sec-Fetch-Site": "same-origin",
		};
	}

	private async resourceGet(
		options: Record<string, unknown>,
		sourceUrl: string,
	): Promise<Record<string, any>> {
		let lastError: string | null = null;
		let lastExc: unknown = null;

		for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
			let session: PinterestSession | null = null;
			try {
				const res = await this.withRequestGate(async () => {
					session = await this.pickSession();
					const host = pickRandom(HOSTS);
					await this.pace();
					const params = new URLSearchParams({
						source_url: sourceUrl,
						data: JSON.stringify({ options, context: {} }),
						_: String(Date.now()),
					});
					const url = `https://${host}/resource/BaseSearchResource/get/?${params.toString()}`;
					return this.fetchWithSession(
						session,
						url,
						this.apiHeaders(session, host, sourceUrl),
					);
				});

				const status = res.status;
				const retryAfter = parseRetryAfter(res);

				if (status === 200) {
					const text = await res.text();
					let json: any;
					try {
						json = JSON.parse(text);
					} catch {
						lastError = "non-JSON 200 response";
						this.invalidateSession(session);
						session = null;
						await this.backoff(attempt);
						continue;
					}
					const rr = (json?.resource_response ?? {}) as Record<string, any>;
					if (rr.status === "success") {
						this.onSuccess();
						return rr;
					}
					const err = (rr.error ?? {}) as Record<string, any>;
					const msg = err.message || rr.status || "unknown error";
					const httpStatus = err.http_status || status;
					if (httpStatus === 404 || err.code === 404 || err.code === 6432) {
						throw new PinterestError(`Pinterest error: ${msg}`);
					}
					if (httpStatus === 429 || err.code === 429) {
						this.onRateLimit(retryAfter, attempt);
						this.invalidateSession(session);
						session = null;
						continue;
					}
					throw new PinterestError(`Pinterest error: ${msg}`);
				}

				if (status === 429) {
					this.onRateLimit(retryAfter, attempt);
					this.invalidateSession(session);
					session = null;
					lastError = "HTTP 429";
					await cancelBody(res);
					continue;
				}

				if (status === 401 || status === 403 || status >= 500) {
					this.invalidateSession(session);
					session = null;
					lastError = `HTTP ${status}`;
					await cancelBody(res);
					await this.backoff(attempt);
					continue;
				}

				const bodyText = await res.text().catch(() => "");
				throw new PinterestError(
					`Pinterest request failed with HTTP ${status}: ${bodyText.slice(0, 200)}`,
				);
			} catch (err) {
				if (err instanceof PinterestError) throw err;
				lastExc = err;
				lastError = `request error: ${err instanceof Error ? err.message : String(err)}`;
				this.invalidateSession(session);
				await this.backoff(attempt);
			}
		}

		if (lastError?.includes("429") || lastError?.includes("403")) {
			throw new PinterestRateLimited(
				`Pinterest rate limit after retries (${lastError})`,
			);
		}
		throw new PinterestError(
			`Pinterest request failed after ${MAX_RETRIES} attempts: ${lastError ?? String(lastExc)}`,
		);
	}

	private async searchPage(
		query: string,
		bookmark: string | null,
	): Promise<{ pins: PinterestPin[]; bookmark: string | null }> {
		const sourceUrl = `/search/pins/?q=${encodeURIComponent(query)}`;
		const options: Record<string, unknown> = {
			query,
			scope: "pins",
			appliedProductFilters: "---",
			domains: null,
			user: null,
			seoDrawerEnabled: false,
			applied_unified_filters: null,
			auto_correction_disabled: false,
			filter_genai: false,
			journey_depth: null,
			source_id: null,
			source_module_id: null,
			source_url: sourceUrl,
			static_feed: false,
			selected_one_bar_modules: null,
			query_pin_sigs: null,
			page_size: PAGE_SIZE,
			gated: false,
			price_max: null,
			price_min: null,
			query_pins: null,
			request_params: null,
			top_pin_ids: null,
			article: null,
			corpus: null,
			filters: null,
			rs: "direct_navigation",
		};
		if (bookmark) options.bookmarks = [bookmark];

		const rr = await this.resourceGet(options, sourceUrl);
		const data = (rr.data ?? {}) as Record<string, any>;
		const pins: PinterestPin[] = [];
		const seen = new Set<string>();
		const rawResults = Array.isArray(data.results) ? data.results : [];

		const add = (item: any) => {
			if (!item || typeof item !== "object" || item.type !== "pin") return;
			const pin = normalizePin(item);
			if (!pin) return;
			const hasVideo =
				(item.videos && typeof item.videos === "object"
					? Object.keys(item.videos).length > 0
					: false) || Boolean(item.is_playable);
			if (hasVideo) return;
			const key = pin.id ?? pin.imageUrl;
			if (seen.has(key)) return;
			seen.add(key);
			pins.push(pin);
		};

		for (const item of rawResults) {
			if (!item || typeof item !== "object") continue;
			if (item.type === "pin") add(item);
			else if (item.type === "module" && Array.isArray(item.pins)) {
				for (const sub of item.pins) add(sub);
			}
		}

		let nextBookmark = rr.bookmark || data.bookmark || null;
		if (nextBookmark === "-end-") nextBookmark = null;
		return { pins, bookmark: nextBookmark };
	}

	async search(query: string, limit = PAGE_SIZE): Promise<PinterestPin[]> {
		const cleaned = query.trim();
		if (!cleaned) throw new PinterestError("Search query is required");
		const max = Math.max(1, Math.min(Math.trunc(limit), 25));
		const allPins: PinterestPin[] = [];
		const seen = new Set<string>();
		let bookmark: string | null = null;
		let pages = 0;
		const maxPages = Math.max(1, Math.ceil(max / PAGE_SIZE) + 1);

		while (allPins.length < max && pages < maxPages) {
			const page = await this.searchPage(cleaned, bookmark);
			pages += 1;
			for (const pin of page.pins) {
				const key = pin.id ?? pin.imageUrl;
				if (seen.has(key)) continue;
				seen.add(key);
				allPins.push(pin);
			}
			bookmark = page.bookmark;
			if (!bookmark || page.pins.length === 0) break;
		}

		return allPins.slice(0, max);
	}
}

let scraper: PinterestScraper | undefined;

export async function searchPinterest(
	query: string,
	limit = PAGE_SIZE,
): Promise<PinterestPin[]> {
	scraper ??= new PinterestScraper();
	return scraper.search(query, limit);
}

export interface PinterestSearchSession {
	id: string;
	userId: string;
	query: string;
	pins: PinterestPin[];
	page: number;
	createdAt: number;
}

const SESSION_TTL_MS = 15 * 60 * 1000;
const MAX_SEARCH_SESSIONS = 500;
const searchSessions = new Map<string, PinterestSearchSession>();

function pruneSessions(): void {
	const now = Date.now();
	for (const [id, session] of searchSessions) {
		if (now - session.createdAt > SESSION_TTL_MS) searchSessions.delete(id);
	}
}

export function createPinterestSession(
	userId: string,
	query: string,
	pins: PinterestPin[],
): PinterestSearchSession {
	pruneSessions();
	const session: PinterestSearchSession = {
		id: randomBytes(8).toString("hex"),
		userId,
		query,
		pins,
		page: 0,
		createdAt: Date.now(),
	};
	searchSessions.set(session.id, session);
	while (searchSessions.size > MAX_SEARCH_SESSIONS) {
		const oldest = searchSessions.keys().next().value;
		if (oldest === undefined) break;
		searchSessions.delete(oldest);
	}
	return session;
}

export function getPinterestSession(id: string): PinterestSearchSession | null {
	const session = searchSessions.get(id);
	if (!session) return null;
	if (Date.now() - session.createdAt > SESSION_TTL_MS) {
		searchSessions.delete(id);
		return null;
	}
	return session;
}

export const PINTEREST_CUSTOM_ID = "pinterest";

export function pinterestNavId(
	sessionId: string,
	action: "prev" | "next",
): string {
	return `${PINTEREST_CUSTOM_ID}:${sessionId}:${action}`;
}

export function pinterestSortId(sessionId: string): string {
	return `${PINTEREST_CUSTOM_ID}:${sessionId}:sort`;
}

export function pinterestDeleteId(sessionId: string): string {
	return `${PINTEREST_CUSTOM_ID}:${sessionId}:delete`;
}

export function pinterestPageModalId(sessionId: string): string {
	return `${PINTEREST_CUSTOM_ID}:${sessionId}:page`;
}

function plainText(value: string): string {
	return value
		.replace(/\s+/g, " ")
		.replace(/([\\*_~`|>])/g, "\\$1")
		.trim();
}

const SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

export function buildPinterestLoadingContainer(
	query: string,
	frame = 0,
): ContainerBuilder {
	const spinner = SPINNER_FRAMES[frame % SPINNER_FRAMES.length] as string;
	const label = plainText(query).slice(0, 100);
	return baseContainer(
		[TextDisplay(`${spinner} Searching Pinterest for \`${label}\`...`)],
		Colors.White,
	);
}

export function startPinterestLoading(
	edit: (frame: number) => Promise<unknown>,
	intervalMs = 800,
): () => Promise<void> {
	let frame = 1;
	let stopped = false;
	let running: Promise<void> | null = null;
	const tick = () => {
		if (stopped || running) return;
		const current = frame;
		frame += 1;
		running = edit(current)
			.then(
				() => undefined,
				() => undefined,
			)
			.finally(() => {
				running = null;
			});
	};
	const timer = setInterval(tick, intervalMs);
	return async () => {
		stopped = true;
		clearInterval(timer);
		if (running) await running;
	};
}

export function buildPinterestContainer(
	session: PinterestSearchSession,
): ContainerBuilder {
	const total = session.pins.length;
	const page = Math.max(0, Math.min(session.page, total - 1));
	session.page = page;
	const pin = session.pins[page] as PinterestPin;
	const isFirst = page === 0;
	const isLast = page >= total - 1;
	const pinUrl =
		pin.pinUrl ??
		`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(session.query)}`;

	return baseContainer(
		[
			MediaGallery([pin.imageUrl]),
			TextDisplay(
				`Page ${page + 1} of ${total} · [Open on Pinterest](${pinUrl})`,
			),
			ActionRow([
				new ButtonBuilder()
					.setStyle(ButtonStyle.Primary)
					.setLabel("◀")
					.setCustomId(pinterestNavId(session.id, "prev"))
					.setDisabled(isFirst),
				new ButtonBuilder()
					.setStyle(ButtonStyle.Primary)
					.setLabel("▶")
					.setCustomId(pinterestNavId(session.id, "next"))
					.setDisabled(isLast),
				new ButtonBuilder()
					.setStyle(ButtonStyle.Secondary)
					.setLabel(`${page + 1}/${total}`)
					.setCustomId(pinterestSortId(session.id)),
				new ButtonBuilder()
					.setStyle(ButtonStyle.Danger)
					.setLabel("🗑")
					.setCustomId(pinterestDeleteId(session.id)),
			]),
		],
		Colors.White,
	);
}
