import { readFileSync } from "node:fs";
import path from "node:path";
import {
	createCanvas,
	GlobalFonts,
	type Image,
	loadImage,
	type SKRSContext2D,
} from "@napi-rs/canvas";
import type { InstagramProfile } from "@/services/instagram";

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
	background: "#030304",
	cardTop: "#17171b",
	cardBottom: "#0c0c0f",
	cardBorder: "#2b2b32",
	divider: "#2c2c34",
	statBox: "#131317",
	statBorder: "#26262d",
	avatarBackground: "#232329",
	text: "#f4f4f6",
	muted: "#9b9ba4",
	icon: "#b9b9c2",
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

function formatCount(value: number): string {
	if (value < 1000) return String(value);
	const units = [
		{ limit: 1_000_000_000, suffix: "B" },
		{ limit: 1_000_000, suffix: "M" },
		{ limit: 1_000, suffix: "K" },
	];
	for (const { limit, suffix } of units) {
		if (value >= limit) {
			const scaled = value / limit;
			const rounded =
				scaled >= 10 ? Math.round(scaled) : Math.round(scaled * 10) / 10;
			return `${rounded}${suffix}`;
		}
	}
	return String(value);
}

function fitsText(ctx: SKRSContext2D, text: string, maxWidth: number): string {
	if (ctx.measureText(text).width <= maxWidth) return text;
	let cut = text;
	while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxWidth) {
		cut = cut.slice(0, -1);
	}
	return `${cut.trimEnd()}…`;
}

function formatMonthYear(date: string): string | null {
	const parsed = new Date(date);
	if (Number.isNaN(parsed.getTime())) return null;
	return new Intl.DateTimeFormat("en-US", {
		month: "long",
		year: "numeric",
	}).format(parsed);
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
	ctx.strokeStyle = "#3a3a43";
	ctx.lineWidth = 4;
	ctx.stroke();
}

function drawInstagramLogo(ctx: SKRSContext2D, x: number, y: number) {
	ctx.save();
	ctx.globalAlpha = 0.78;
	ctx.strokeStyle = COLORS.icon;
	ctx.lineWidth = 6;

	roundedRect(ctx, x - 31, y - 31, 62, 62, 18);
	ctx.stroke();

	ctx.beginPath();
	ctx.arc(x, y, 14, 0, Math.PI * 2);
	ctx.stroke();

	ctx.beginPath();
	ctx.arc(x + 16, y - 16, 4, 0, Math.PI * 2);
	ctx.fillStyle = COLORS.icon;
	ctx.fill();
	ctx.restore();
}

function drawCalendarIcon(ctx: SKRSContext2D, x: number, y: number) {
	ctx.save();
	ctx.strokeStyle = COLORS.icon;
	ctx.lineWidth = 3;
	ctx.lineJoin = "round";

	roundedRect(ctx, x - 14, y - 12, 28, 26, 6);
	ctx.stroke();

	ctx.beginPath();
	ctx.moveTo(x - 14, y - 2);
	ctx.lineTo(x + 14, y - 2);
	ctx.moveTo(x - 7, y - 17);
	ctx.lineTo(x - 7, y - 9);
	ctx.moveTo(x + 7, y - 17);
	ctx.lineTo(x + 7, y - 9);
	ctx.stroke();
	ctx.restore();
}

function drawStats(
	ctx: SKRSContext2D,
	stats: { label: string; value: string }[],
) {
	const boxX = 370;
	const boxY = 222;
	const boxW = 750;
	const boxH = 104;

	roundedRect(ctx, boxX, boxY, boxW, boxH, boxH / 2);
	ctx.fillStyle = COLORS.statBox;
	ctx.fill();
	ctx.strokeStyle = COLORS.statBorder;
	ctx.lineWidth = 1.5;
	ctx.stroke();

	const columnWidth = boxW / stats.length;
	stats.forEach((stat, index) => {
		const centerX = boxX + index * columnWidth + columnWidth / 2;
		if (index > 0) {
			const x = boxX + index * columnWidth;
			ctx.beginPath();
			ctx.moveTo(x, boxY + 22);
			ctx.lineTo(x, boxY + boxH - 22);
			ctx.strokeStyle = COLORS.statBorder;
			ctx.lineWidth = 1.5;
			ctx.stroke();
		}

		ctx.textAlign = "center";
		ctx.textBaseline = "alphabetic";
		ctx.fillStyle = COLORS.text;
		ctx.font = `32px "${SEMIBOLD_FONT}", "${EMOJI_FONT}"`;
		ctx.fillText(stat.value, centerX, boxY + 48);

		ctx.fillStyle = COLORS.muted;
		ctx.font = `22px "${REGULAR_FONT}", "${EMOJI_FONT}"`;
		ctx.fillText(stat.label, centerX, boxY + 80);
	});
	ctx.textAlign = "left";
}

export async function renderInstagramCard(
	profile: InstagramProfile,
): Promise<Buffer> {
	const canvas = createCanvas(WIDTH, HEIGHT);
	const ctx = canvas.getContext("2d");

	ctx.fillStyle = COLORS.background;
	ctx.fillRect(0, 0, WIDTH, HEIGHT);

	const cardX = 20;
	const cardY = 20;
	const cardW = 1160;
	const cardH = 380;
	const cardRadius = 28;

	const gradient = ctx.createLinearGradient(
		cardX,
		cardY,
		cardX + cardW,
		cardY + cardH,
	);
	gradient.addColorStop(0, COLORS.cardTop);
	gradient.addColorStop(1, COLORS.cardBottom);
	roundedRect(ctx, cardX, cardY, cardW, cardH, cardRadius);
	ctx.fillStyle = gradient;
	ctx.fill();
	ctx.strokeStyle = COLORS.cardBorder;
	ctx.lineWidth = 1.5;
	ctx.stroke();

	ctx.save();
	roundedRect(ctx, cardX, cardY, cardW, cardH, cardRadius);
	ctx.clip();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.025)";
	ctx.lineWidth = 60;
	ctx.beginPath();
	ctx.arc(1100, 90, 140, 0, Math.PI * 2);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(1190, 320, 170, 0, Math.PI * 2);
	ctx.stroke();
	ctx.restore();

	let avatar: Image | null = null;
	if (profile.avatarUrl) {
		try {
			const response = await fetch(profile.avatarUrl, {
				headers: { "User-Agent": "Mozilla/5.0" },
				signal: AbortSignal.timeout(10_000),
			});
			if (response.ok) {
				avatar = await loadImage(Buffer.from(await response.arrayBuffer()));
			}
		} catch {
			avatar = null;
		}
	}
	drawAvatar(ctx, avatar, 180, 210, 108);

	ctx.beginPath();
	ctx.moveTo(330, 58);
	ctx.lineTo(330, 362);
	ctx.strokeStyle = COLORS.divider;
	ctx.lineWidth = 2;
	ctx.stroke();

	ctx.textBaseline = "alphabetic";
	ctx.fillStyle = COLORS.text;
	ctx.font = `52px "${SEMIBOLD_FONT}", "${EMOJI_FONT}"`;
	const displayName = profile.fullName || `@${profile.username}`;
	ctx.fillText(fitsText(ctx, displayName, 620), 375, 140);

	ctx.fillStyle = COLORS.muted;
	ctx.font = `28px "${REGULAR_FONT}", "${EMOJI_FONT}"`;
	const subtitle = profile.biography || `@${profile.username}`;
	ctx.fillText(fitsText(ctx, subtitle.replace(/\s+/g, " "), 660), 375, 196);

	drawStats(ctx, [
		{ label: "Posts", value: formatCount(profile.postsCount) },
		{ label: "Followers", value: formatCount(profile.followersCount) },
		{ label: "Following", value: formatCount(profile.followingCount) },
	]);

	drawInstagramLogo(ctx, 1090, 92);

	ctx.beginPath();
	ctx.moveTo(66, 344);
	ctx.lineTo(1134, 344);
	ctx.strokeStyle = COLORS.divider;
	ctx.lineWidth = 1.5;
	ctx.stroke();

	drawCalendarIcon(ctx, 100, 371);
	const joined = profile.joinedAt ? formatMonthYear(profile.joinedAt) : null;
	const footer = joined
		? `Joined • ${joined}`
		: `On Instagram • @${profile.username}`;
	ctx.fillStyle = COLORS.muted;
	ctx.font = `25px "${REGULAR_FONT}", "${EMOJI_FONT}"`;
	ctx.fillText(fitsText(ctx, footer, 880), 140, 380);

	return canvas.toBuffer("image/png");
}
