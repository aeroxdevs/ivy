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

async function removeResult(
	player: PlayerStructure,
	rawPosition: string,
): Promise<MusicResult> {
	const size = player.queue.size;
	if (size === 0) return fail("There are no songs in the queue.");
	const position = Number(rawPosition);
	if (!Number.isInteger(position) || position < 1 || position > size) {
		return fail(`Enter a number from 1 to ${size}.`);
	}
	const track = player.queue.tracks[position - 1];
	if (!track) return fail("That track is no longer in the queue.");
	const removed = await player.queue.remove(track);
	if (removed.length === 0) {
		return fail("That track is no longer in the queue.");
	}
	return {
		ok: true,
		components: [buildNotice("Removed", `Removed ${trackLinkedLabel(track)}.`)],
		flags: MessageFlags.IsComponentsV2,
	};
}

export async function runRemovePrefix(
	message: Message,
	args: string[],
): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(await removeResult(player, args[0] ?? ""));
}

export async function runRemoveSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	const position = String(interaction.options.getInteger("position", true));
	await slashReply(interaction)(await removeResult(player, position));
}
