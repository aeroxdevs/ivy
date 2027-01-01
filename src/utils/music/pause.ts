import type { ChatInputCommandInteraction, Message } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import {
	fail,
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";

async function pauseResult(player: PlayerStructure): Promise<MusicResult> {
	if (player.paused) return fail("The music is already paused.");
	await player.setPaused(true);
	return { ok: true, content: "Paused the music." };
}

export async function runPausePrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(await pauseResult(player));
}

export async function runPauseSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	await slashReply(interaction)(await pauseResult(player));
}
