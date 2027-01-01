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

async function resumeResult(player: PlayerStructure): Promise<MusicResult> {
	if (!player.paused) return fail("The music is not paused.");
	await player.setPaused(false);
	return { ok: true, content: "Resumed the music." };
}

export async function runResumePrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(await resumeResult(player));
}

export async function runResumeSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	await slashReply(interaction)(await resumeResult(player));
}
