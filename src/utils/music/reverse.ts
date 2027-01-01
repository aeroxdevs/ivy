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
import { buildNotice } from "./ui";

async function reverseResult(player: PlayerStructure): Promise<MusicResult> {
	const tracks = player.queue.tracks;
	if (tracks.length < 2) {
		return fail("There are not enough songs in the queue to reverse.");
	}
	const reversed = [...tracks].reverse();
	await player.queue.splice(0, reversed.length, reversed);
	return {
		ok: true,
		components: [buildNotice("Reversed", "Reversed the queue.")],
		flags: MessageFlags.IsComponentsV2,
	};
}

export async function runReversePrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(await reverseResult(player));
}

export async function runReverseSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	await slashReply(interaction)(await reverseResult(player));
}
