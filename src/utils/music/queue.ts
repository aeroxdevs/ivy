import type { ChatInputCommandInteraction, Message } from "discord.js";
import { ActionRowBuilder, type ButtonBuilder } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { secondaryButton } from "@/utils/core/components";
import {
	fail,
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";

export const QUEUE_ITEMS_PER_PAGE = 10;
export const QUEUE_PAGE_PREFIX = "queue";

export function paginateQueue(lines: readonly string[], requestedPage: number) {
	const totalPages = Math.max(
		1,
		Math.ceil(lines.length / QUEUE_ITEMS_PER_PAGE),
	);
	const page = Math.min(Math.max(1, requestedPage), totalPages);
	const start = (page - 1) * QUEUE_ITEMS_PER_PAGE;
	return {
		page,
		totalPages,
		pageLines: lines.slice(start, start + QUEUE_ITEMS_PER_PAGE),
	};
}

export function queueContent(lines: readonly string[]): string {
	const body = lines.length > 0 ? lines.join("\n") : "The queue is empty.";
	return `Current Queue:\n${body}`;
}

export function queuePaginationRow(
	page: number,
	totalPages: number,
): ActionRowBuilder<ButtonBuilder> {
	const atFirst = page <= 1;
	const atLast = page >= totalPages;
	return new ActionRowBuilder<ButtonBuilder>().addComponents(
		secondaryButton("First", `${QUEUE_PAGE_PREFIX}:first:${page}`, atFirst),
		secondaryButton("Prev", `${QUEUE_PAGE_PREFIX}:prev:${page}`, atFirst),
		secondaryButton(
			`${page}/${totalPages}`,
			`${QUEUE_PAGE_PREFIX}:page:${page}`,
			true,
		),
		secondaryButton("Next", `${QUEUE_PAGE_PREFIX}:next:${page}`, atLast),
		secondaryButton("Last", `${QUEUE_PAGE_PREFIX}:last:${page}`, atLast),
	);
}

export function queueTargetPage(
	action: string,
	currentPage: number,
	totalPages: number,
): number {
	switch (action) {
		case "first":
			return 1;
		case "prev":
			return currentPage - 1;
		case "next":
			return currentPage + 1;
		case "last":
			return totalPages;
		default:
			return currentPage;
	}
}

function queueResult(player: PlayerStructure, requested: number): MusicResult {
	const lines = player.queue.tracks.map(
		(track, index) =>
			`${index + 1}. ${track.info.title} - ${track.info.author}`,
	);
	const { totalPages } = paginateQueue(lines, 1);
	if (requested < 1 || requested > totalPages) {
		return fail(
			`Invalid page number. Please enter a number between 1 and ${totalPages}.`,
		);
	}
	const { page, pageLines } = paginateQueue(lines, requested);
	return {
		ok: true,
		content: queueContent(pageLines),
		components: [queuePaginationRow(page, totalPages)],
	};
}

export async function runQueuePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	const requested = args[0] ? Number(args[0]) : 1;
	if (!Number.isInteger(requested)) {
		await message.reply({
			content: "Invalid page number. Please enter a valid number.",
		});
		return;
	}
	await prefixReply(message)(queueResult(player, requested));
}

export async function runQueueSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	const requested = interaction.options.getInteger("page") ?? 1;
	await slashReply(interaction)(queueResult(player, requested));
}
