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

async function pauseResult(player: PlayerStructure): Promise<MusicResult> {
	if (player.paused) return fail("The music is already paused.");
	await player.setPaused(true);
	const current = player.queue.current;
	return {
		ok: true,
		components: [
			buildNotice(
				"Paused",
				current ? `Paused ${trackLinkedLabel(current)}` : "Playback paused.",
			),
		],
		flags: MessageFlags.IsComponentsV2,
	};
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
