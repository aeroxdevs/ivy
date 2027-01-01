import type { ChatInputCommandInteraction, Message } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import {
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";

async function stopResult(player: PlayerStructure): Promise<MusicResult> {
	await player.stop({ destroy: true, clearQueue: true, leaveVoice: true });
	return { ok: true, content: "Stopped the music and cleared the queue." };
}

export async function runStopPrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(await stopResult(player));
}

export async function runStopSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	await slashReply(interaction)(await stopResult(player));
}
