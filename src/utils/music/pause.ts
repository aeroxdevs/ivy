import type { ChatInputCommandInteraction, Message } from "discord.js";
import { MessageFlags } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { refreshNowplaying } from "./events";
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
	const result = await pauseResult(player);
	await prefixReply(message)(result);
	if (result.ok) await refreshNowplaying(message.client, player);
}

export async function runPauseSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	const result = await pauseResult(player);
	await slashReply(interaction)(result);
	if (result.ok) await refreshNowplaying(interaction.client, player);
}
