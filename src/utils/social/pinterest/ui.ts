import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";
import { fetchPinterestImage } from "./image";
import type { PinterestPin, PinterestSearchSession } from "./types";

export const PINTEREST_CUSTOM_ID = "pinterest";

export function pinterestNavId(
	sessionId: string,
	action: "prev" | "next",
): string {
	return `${PINTEREST_CUSTOM_ID}:${sessionId}:${action}`;
}

export function pinterestPageModalId(sessionId: string): string {
	return `${PINTEREST_CUSTOM_ID}:${sessionId}:page`;
}

export function pinterestDeleteId(sessionId: string): string {
	return `${PINTEREST_CUSTOM_ID}:${sessionId}:delete`;
}

export function buildPinterestButtons(
	session: PinterestSearchSession,
): ActionRowBuilder<ButtonBuilder>[] {
	const total = session.pins.length;
	const page = Math.max(0, Math.min(session.page, total - 1));
	session.page = page;
	const pin = session.pins[page] as PinterestPin;
	const pinUrl =
		pin.pinUrl ??
		`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(session.query)}`;

	const navRow = new ActionRowBuilder<ButtonBuilder>().addComponents(
		new ButtonBuilder()
			.setStyle(ButtonStyle.Secondary)
			.setLabel("Previous")
			.setCustomId(pinterestNavId(session.id, "prev"))
			.setDisabled(page <= 0),
		new ButtonBuilder()
			.setStyle(ButtonStyle.Secondary)
			.setLabel(`${page + 1}/${total}`)
			.setCustomId(pinterestPageModalId(session.id)),
		new ButtonBuilder()
			.setStyle(ButtonStyle.Secondary)
			.setLabel("Next")
			.setCustomId(pinterestNavId(session.id, "next"))
			.setDisabled(page >= total - 1),
	);

	const actionRow = new ActionRowBuilder<ButtonBuilder>().addComponents(
		new ButtonBuilder()
			.setStyle(ButtonStyle.Secondary)
			.setLabel("Del")
			.setCustomId(pinterestDeleteId(session.id)),
		new ButtonBuilder()
			.setStyle(ButtonStyle.Link)
			.setLabel("Open on Pinterest")
			.setURL(pinUrl),
	);

	return [navRow, actionRow];
}

export function pinterestPageContent(
	session: PinterestSearchSession,
): string | undefined {
	const total = session.pins.length;
	const page = Math.max(0, Math.min(session.page, total - 1));
	const pin = session.pins[page] as PinterestPin;
	const name = plainText(pin.title).slice(0, 500);
	return name || undefined;
}

export async function buildPinterestPayload(
	session: PinterestSearchSession,
): Promise<{
	content?: string;
	files: { attachment: Buffer; name: string }[];
	components: ActionRowBuilder<ButtonBuilder>[];
}> {
	const total = session.pins.length;
	const page = Math.max(0, Math.min(session.page, total - 1));
	session.page = page;
	const pin = session.pins[page] as PinterestPin;
	const image = await fetchPinterestImage(pin);
	const content = pinterestPageContent(session);
	return {
		...(content ? { content } : {}),
		files: [{ attachment: image.buffer, name: image.name }],
		components: buildPinterestButtons(session),
	};
}

function plainText(value: string): string {
	return value
		.replace(/\s+/g, " ")
		.replace(/@(everyone|here)/gi, "@\u200b$1")
		.replace(/<(@[!&]?)/g, "<\u200b$1")
		.replace(/([\\*_~`|>])/g, "\\$1")
		.trim();
}
