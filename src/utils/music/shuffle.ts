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

async function shuffleResult(player: PlayerStructure): Promise<MusicResult> {
	if (player.queue.size < 2) {
		return fail("There are not enough songs in the queue to shuffle.");
	}
	await player.queue.shuffle();
	return {
		ok: true,
		components: [buildNotice("Shuffled", "Shuffled the queue.")],
		flags: MessageFlags.IsComponentsV2,
	};
}

export async function runShufflePrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(await shuffleResult(player));
}

export async function runShuffleSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	await slashReply(interaction)(await shuffleResult(player));
}
