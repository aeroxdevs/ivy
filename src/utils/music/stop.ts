import type { ChatInputCommandInteraction, Message } from "discord.js";
import { MessageFlags } from "discord.js";
import type { TrackStructure } from "hoshimi";
import { buildQueueConfirmPrompt } from "./queue";
import { prefixPlayer, slashPlayer } from "./shared";

function stopPrompt(track: TrackStructure | null, userId: string) {
	return buildQueueConfirmPrompt({
		content: "Stop playback, clear the queue, and leave the voice channel?",
		confirmLabel: "Stop",
		kind: "stop",
		userId,
		track,
	});
}

export async function runStopPrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await message.reply(stopPrompt(player.queue.current, message.author.id));
}

export async function runStopSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	await interaction.reply({
		...stopPrompt(player.queue.current, interaction.user.id),
		flags: MessageFlags.Ephemeral,
	});
}
