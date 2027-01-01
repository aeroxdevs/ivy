import type { ChatInputCommandInteraction, Message } from "discord.js";
import { MessageFlags } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import {
	fail,
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";
import { buildNotice, trackLinkedLabel } from "./ui";

async function moveResult(
	player: PlayerStructure,
	rawFrom: string,
	rawTo: string,
): Promise<MusicResult> {
	const size = player.queue.size;
	if (size === 0) return fail("There are no songs in the queue.");
	const from = Number(rawFrom);
	const to = Number(rawTo);
	if (
		!Number.isInteger(from) ||
		!Number.isInteger(to) ||
		from < 1 ||
		from > size ||
		to < 1 ||
		to > size
	) {
		return fail(`Enter positions from 1 to ${size}.`);
	}
	if (from === to) return fail("That track is already at that position.");
	const track = player.queue.tracks[from - 1];
	if (!track) return fail("That track is no longer in the queue.");
	const currentIndex = player.queue.tracks.indexOf(track);
	if (currentIndex === -1) {
		return fail("That track is no longer in the queue.");
	}
	await player.queue.move(track, to - 1);
	return {
		ok: true,
		components: [
			buildNotice(
				"Moved",
				`Moved ${trackLinkedLabel(track)} to position **${to}**.`,
			),
		],
		flags: MessageFlags.IsComponentsV2,
	};
}

export async function runMovePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(
		await moveResult(player, args[0] ?? "", args[1] ?? ""),
	);
}

export async function runMoveSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	const from = String(interaction.options.getInteger("from", true));
	const to = String(interaction.options.getInteger("to", true));
	await slashReply(interaction)(await moveResult(player, from, to));
}
