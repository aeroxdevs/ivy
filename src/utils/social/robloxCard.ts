import { readFileSync } from "node:fs";
import path from "node:path";
import {
	createCanvas,
	GlobalFonts,
	type Image,
	loadImage,
	type SKRSContext2D,
} from "@napi-rs/canvas";
import type { RobloxUser } from "@/utils/social/roblox";

const REGULAR_FONT = "Poppins";
const SEMIBOLD_FONT = "Poppins SemiBold";
const EMOJI_FONT = "Noto Emoji";
const FONT_DIR = path.join(process.cwd(), "assets", "fonts");

function registerFont(file: string, name: string) {
	try {
		GlobalFonts.register(readFileSync(path.join(FONT_DIR, file)), name);
	} catch {
		// Font missing: canvas falls back to a default font.
	}
}

registerFont("Poppins-Regular.ttf", REGULAR_FONT);
registerFont("Poppins-SemiBold.ttf", SEMIBOLD_FONT);
registerFont("NotoEmoji.ttf", EMOJI_FONT);

const WIDTH = 1200;
const HEIGHT = 420;
const COLORS = {
	background: "#0a0a0d",
	card: "#121216",
	cardBorder: "#26262e",
	divider: "#2a2a32",
	statBox: "#17171d",
	statBorder: "#25252c",
	avatarBackground: "#232329",
	text: "#f5f6f8",
	muted: "#9a9aa5",
	logo: "#cdd4e0",
};

function roundedRect(
	ctx: SKRSContext2D,
	x: number,
	y: number,
	width: number,
	height: number,
	radius: number,
) {
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + width, y, x + width, y + height, radius);
	ctx.arcTo(x + width, y + height, x, y + height, radius);
	ctx.arcTo(x, y + height, x, y, radius);
	ctx.arcTo(x, y, x + width, y, radius);
	ctx.closePath();
}

function drawPersonIcon(
	ctx: SKRSContext2D,
	x: number,
	y: number,
	color: string,
) {
	ctx.fillStyle = color;
	ctx.beginPath();
	ctx.arc(x, y - 7, 5.5, 0, Math.PI * 2);
	ctx.fill();
	roundedRect(ctx, x - 9, y - 1, 18, 11, 5);
	ctx.fill();
}

function drawPlusIcon(ctx: SKRSContext2D, x: number, y: number, color: string) {
	ctx.strokeStyle = color;
	ctx.lineWidth = 2.5;
	ctx.beginPath();
	ctx.moveTo(x - 4, y);
	ctx.lineTo(x + 4, y);
	ctx.moveTo(x, y - 4);
	ctx.lineTo(x, y + 4);
	ctx.stroke();
}

function drawGroupIcon(
	ctx: SKRSContext2D,
	x: number,
	y: number,
	color: string,
) {
	drawPersonIcon(ctx, x - 6, y, color);
	drawPersonIcon(ctx, x + 6, y + 2, color);
}

function fitsText(ctx: SKRSContext2D, text: string, maxWidth: number): string {
	if (ctx.measureText(text).width <= maxWidth) return text;
	let cut = text;
	while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxWidth) {
		cut = cut.slice(0, -1);
	}
	return `${cut.trimEnd()}…`;
}

function wrapBio(
	ctx: SKRSContext2D,
	text: string,
	maxWidth: number,
	maxLines: number,
): string[] {
	const lines: string[] = [];
	let current = "";
	for (const word of text.split(/\s+/).filter(Boolean)) {
		const next = current ? `${current} ${word}` : word;
		if (ctx.measureText(next).width <= maxWidth) {
			current = next;
			continue;
		}
		if (current) lines.push(current);
		current = word;
		if (lines.length === maxLines) break;
	}
	if (current && lines.length < maxLines) lines.push(current);

	const words = text.split(/\s+/).filter(Boolean).length;
	const shown = lines.join(" ").split(/\s+/).filter(Boolean).length;
	if (lines.length > 0 && shown < words) {
		lines[lines.length - 1] = fitsText(
			ctx,
			`${lines[lines.length - 1]} …`,
			maxWidth,
		);
	}
	return lines.slice(0, maxLines).map((line) => fitsText(ctx, line, maxWidth));
}

function drawRobloxLogo(ctx: SKRSContext2D, x: number, y: number) {
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(-0.3);
	ctx.fillStyle = COLORS.logo;
	roundedRect(ctx, -30, -30, 60, 60, 4);
	ctx.fill();
	ctx.fillStyle = COLORS.card;
	roundedRect(ctx, -11, -11, 22, 22, 2);
	ctx.fill();
	ctx.restore();
}

function drawAvatar(
	ctx: SKRSContext2D,
	avatar: Image | null,
	centerX: number,
	centerY: number,
	radius: number,
) {
	ctx.save();
	ctx.beginPath();
	ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
	ctx.closePath();
	ctx.fillStyle = COLORS.avatarBackground;
	ctx.fill();
	ctx.clip();
	if (avatar) {
		ctx.drawImage(
			avatar,
			centerX - radius,
			centerY - radius,
			radius * 2,
			radius * 2,
		);
	}
	ctx.restore();

	ctx.beginPath();
	ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
	ctx.strokeStyle = "#34343d";
	ctx.lineWidth = 4;
	ctx.stroke();
}

function drawStats(
	ctx: SKRSContext2D,
	stats: { label: string; value: string; icon: "person" | "plus" | "group" }[],
) {
	const boxX = 365;
	const boxY = 258;
	const boxW = 765;
	const boxH = 114;

	roundedRect(ctx, boxX, boxY, boxW, boxH, 22);
	ctx.fillStyle = COLORS.statBox;
	ctx.fill();
	ctx.strokeStyle = COLORS.statBorder;
	ctx.lineWidth = 1.5;
	ctx.stroke();

	const columnWidth = boxW / stats.length;
	stats.forEach((stat, index) => {
		const x = boxX + index * columnWidth;
		if (index > 0) {
			ctx.beginPath();
			ctx.moveTo(x, boxY + 22);
			ctx.lineTo(x, boxY + boxH - 22);
			ctx.strokeStyle = COLORS.statBorder;
			ctx.lineWidth = 1.5;
			ctx.stroke();
		}

		const iconX = x + 42;
		const iconY = boxY + 46;
		if (stat.icon === "person") drawPersonIcon(ctx, iconX, iconY, COLORS.muted);
		if (stat.icon === "plus") {
			drawPersonIcon(ctx, iconX - 5, iconY, COLORS.muted);
			drawPlusIcon(ctx, iconX + 8, iconY - 1, COLORS.muted);
		}
		if (stat.icon === "group") drawGroupIcon(ctx, iconX, iconY, COLORS.muted);

		ctx.fillStyle = COLORS.muted;
		ctx.font = `21px "${REGULAR_FONT}", "${EMOJI_FONT}"`;
		ctx.textBaseline = "alphabetic";
		ctx.fillText(stat.label, x + 64, boxY + 52);

		ctx.fillStyle = COLORS.text;
		ctx.font = `30px "${SEMIBOLD_FONT}", "${EMOJI_FONT}"`;
		ctx.fillText(stat.value, x + 64, boxY + 92);
	});
}

export async function renderRobloxCard(user: RobloxUser): Promise<Buffer> {
	// Fetch avatar before allocating the card surface so slow CDN responses don't pin Skia memory.
	let avatar: Image | null = null;
	if (user.avatarUrl) {
		try {
			const response = await fetch(user.avatarUrl, {
				signal: AbortSignal.timeout(5000),
			});
			if (response.ok) {
				avatar = await loadImage(Buffer.from(await response.arrayBuffer()));
			}
		} catch {
			avatar = null;
		}
	}

	const canvas = createCanvas(WIDTH, HEIGHT);
	const ctx = canvas.getContext("2d");

	ctx.fillStyle = COLORS.background;
	ctx.fillRect(0, 0, WIDTH, HEIGHT);

	roundedRect(ctx, 20, 20, WIDTH - 40, HEIGHT - 40, 28);
	ctx.fillStyle = COLORS.card;
	ctx.fill();
	ctx.strokeStyle = COLORS.cardBorder;
	ctx.lineWidth = 2;
	ctx.stroke();

	drawAvatar(ctx, avatar, 180, 210, 112);

	ctx.beginPath();
	ctx.moveTo(325, 80);
	ctx.lineTo(325, 340);
	ctx.strokeStyle = COLORS.divider;
	ctx.lineWidth = 2;
	ctx.stroke();

	ctx.textBaseline = "alphabetic";
	const name = `@${user.name}`;
	ctx.fillStyle = COLORS.text;
	ctx.font = `56px "${SEMIBOLD_FONT}", "${EMOJI_FONT}"`;
	ctx.fillText(name, 365, 146);
	const bioText = user.description.trim() || "This user does not have a Bio.";
	ctx.fillStyle = COLORS.muted;
	ctx.font = `30px "${REGULAR_FONT}", "${EMOJI_FONT}"`;
	const bioLines = wrapBio(ctx, bioText.replace(/\s+/g, " "), 755, 2);
	bioLines.forEach((line, index) => {
		ctx.fillText(line, 365, 200 + index * 36);
	});

	drawStats(ctx, [
		{ label: "Friends", value: String(user.friendsCount ?? 0), icon: "person" },
		{
			label: "Followers",
			value: String(user.followersCount ?? 0),
			icon: "plus",
		},
		{
			label: "Following",
			value: String(user.followingsCount ?? 0),
			icon: "plus",
		},
		{ label: "Groups", value: String(user.groupsCount ?? 0), icon: "group" },
	]);

	drawRobloxLogo(ctx, 1080, 112);

	return canvas.toBuffer("image/png");
}
