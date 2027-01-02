import type { ChatInputCommandInteraction, Message } from "discord.js";
import {
	ActionRowBuilder,
	type ButtonBuilder,
	type ContainerBuilder,
	MessageFlags,
	type SectionBuilder,
} from "discord.js";
import type { PlayerStructure } from "hoshimi";
import {
	ActionRow,
	baseSection,
	dangerButton,
	MenuActionItem,
	MenuActionItemStyle,
	OverflowMenu,
	OverflowMenuGroup,
	secondaryButton,
	TextDisplay,
} from "@/utils/core/components";
import {
	fail,
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";
import {
	buildQueueContainer,
	type TrackLike,
	trackIdentity,
	trackLabel,
	trackMeta,
} from "./ui";

export const QUEUE_ITEMS_PER_PAGE = 5;
export const QUEUE_FIRST_PAGE_ITEMS = 4;
export const QUEUE_PAGE_PREFIX = "queue";

export type QueueConfirmKind = "clear" | "stop";

function queueControlId(
	action: string,
	page: number,
	ownerId?: string,
): string {
	return `${QUEUE_PAGE_PREFIX}:${action}:0:${page}${ownerId ? `:${ownerId}` : ""}`;
}

function queueControlMenu(page: number, trackCount: number, ownerId?: string) {
	return OverflowMenu([
		OverflowMenuGroup([
			MenuActionItem("Reverse", {
				customId: queueControlId("reverse", page, ownerId),
				disabled: trackCount < 2,
			}),
			MenuActionItem("Shuffle", {
				customId: queueControlId("shuffle", page, ownerId),
				disabled: trackCount < 2,
			}),
			MenuActionItem("Clear", {
				customId: queueControlId("clear", page, ownerId),
				style: MenuActionItemStyle.Danger,
				disabled: trackCount === 0,
			}),
		]),
	]);
}

function queuePageRange(page: number): { start: number; count: number } {
	if (page === 1) return { start: 0, count: QUEUE_FIRST_PAGE_ITEMS };
	return {
		start: QUEUE_FIRST_PAGE_ITEMS + (page - 2) * QUEUE_ITEMS_PER_PAGE,
		count: QUEUE_ITEMS_PER_PAGE,
	};
}

export function queueTotalPages(trackCount: number): number {
	return Math.max(
		1,
		trackCount <= QUEUE_FIRST_PAGE_ITEMS
			? 1
			: 1 +
					Math.ceil(
						(trackCount - QUEUE_FIRST_PAGE_ITEMS) / QUEUE_ITEMS_PER_PAGE,
					),
	);
}

function clampQueuePage(page: number, totalPages: number): number {
	return Math.min(Math.max(1, page), totalPages);
}

export function queuePaginationRow(
	page: number,
	totalPages: number,
	ownerId?: string,
): ActionRowBuilder<ButtonBuilder> {
	const atFirst = page <= 1;
	const atLast = page >= totalPages;
	const suffix = ownerId ? `:${ownerId}` : "";
	return new ActionRowBuilder<ButtonBuilder>().addComponents(
		secondaryButton(
			"First",
			`${QUEUE_PAGE_PREFIX}:first:${page}${suffix}`,
			atFirst,
		),
		secondaryButton(
			"Prev",
			`${QUEUE_PAGE_PREFIX}:prev:${page}${suffix}`,
			atFirst,
		),
		secondaryButton(
			"Next",
			`${QUEUE_PAGE_PREFIX}:next:${page}${suffix}`,
			atLast,
		),
		secondaryButton(
			"Jump",
			`${QUEUE_PAGE_PREFIX}:jump:${page}${suffix}`,
			totalPages <= 1,
		),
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
			return clampQueuePage(currentPage - 1, totalPages);
		case "next":
			return clampQueuePage(currentPage + 1, totalPages);
		case "last":
			return totalPages;
		default:
			return clampQueuePage(currentPage, totalPages);
	}
}

export function queueItemId(
	action: "play" | "move" | "remove",
	index: number,
	page: number,
	key: string,
	ownerId?: string,
): string {
	return `${QUEUE_PAGE_PREFIX}:${action}:${index}:${page}:${key}${ownerId ? `:${ownerId}` : ""}`;
}

export function queueConfirmId(
	kind: QueueConfirmKind,
	userId: string,
	key: string,
): string {
	return `${QUEUE_PAGE_PREFIX}:confirm${kind}:${userId}:${key}`;
}

export function queueCancelId(kind: QueueConfirmKind, userId: string): string {
	return `${QUEUE_PAGE_PREFIX}:cancel${kind}:${userId}`;
}

export function buildQueueConfirmPrompt(options: {
	content: string;
	confirmLabel: string;
	kind: QueueConfirmKind;
	userId: string;
	track: TrackLike | null;
}) {
	const key = trackIdentity(options.track);
	return {
		content: options.content,
		components: [
			ActionRow([
				dangerButton(
					options.confirmLabel,
					queueConfirmId(options.kind, options.userId, key),
				),
				secondaryButton("Cancel", queueCancelId(options.kind, options.userId)),
			]),
		],
	};
}

function queueItems(
	tracks: readonly TrackLike[],
	page: number,
	ownerId?: string,
): SectionBuilder[] {
	const { start, count } = queuePageRange(page);
	return tracks.slice(start, start + count).map((track, offset) => {
		const index = start + offset;
		const key = trackIdentity(track);
		const text = TextDisplay(
			`**${index + 1}.** ${trackLabel(track)}\n-# ${trackMeta(track)}`,
		);
		const menu = OverflowMenu([
			OverflowMenuGroup([
				MenuActionItem("Play Now", {
					customId: queueItemId("play", index, page, key, ownerId),
				}),
				MenuActionItem("Move", {
					customId: queueItemId("move", index, page, key, ownerId),
					disabled: tracks.length < 2,
				}),
				MenuActionItem("Remove", {
					customId: queueItemId("remove", index, page, key, ownerId),
					style: MenuActionItemStyle.Danger,
				}),
			]),
		]);
		return baseSection([text], menu);
	});
}

export function buildQueueMessage(
	player: PlayerStructure,
	requestedPage: number,
	ownerId?: string,
): { components: ContainerBuilder[]; flags: MessageFlags.IsComponentsV2 } {
	const tracks = player.queue.tracks;
	const totalPages = queueTotalPages(tracks.length);
	const page = clampQueuePage(requestedPage, totalPages);
	const totalDuration = tracks.reduce(
		(sum, track) => sum + Math.max(0, track.info.length ?? 0),
		0,
	);
	const pagination =
		totalPages > 1 ? queuePaginationRow(page, totalPages, ownerId) : undefined;
	return {
		components: [
			buildQueueContainer({
				current: page === 1 ? player.queue.current : null,
				currentMenu:
					page === 1
						? queueControlMenu(page, tracks.length, ownerId)
						: undefined,
				totalTracks: tracks.length,
				totalDurationMs: totalDuration,
				items: queueItems(tracks, page, ownerId),
				pagination,
				page,
				totalPages,
			}),
		],
		flags: MessageFlags.IsComponentsV2,
	};
}

function queueResult(
	player: PlayerStructure,
	requested: number,
	ownerId: string,
): MusicResult {
	const totalPages = queueTotalPages(player.queue.tracks.length);
	if (requested < 1 || requested > totalPages) {
		return fail(
			`Invalid page number. Please enter a number between 1 and ${totalPages}.`,
		);
	}
	return { ok: true, ...buildQueueMessage(player, requested, ownerId) };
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
	await prefixReply(message)(queueResult(player, requested, message.author.id));
}

export async function runQueueSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	const requested = interaction.options.getInteger("page") ?? 1;
	await slashReply(interaction)(
		queueResult(player, requested, interaction.user.id),
	);
}
