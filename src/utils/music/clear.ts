import type { ChatInputCommandInteraction, Message } from "discord.js";
import { MessageFlags } from "discord.js";
import type { PlayerStructure, TrackStructure } from "hoshimi";
import { buildQueueConfirmPrompt } from "./queue";
import { prefixPlayer, slashPlayer } from "./shared";

function clearPrompt(
	player: PlayerStructure,
	userId: string,
	track: TrackStructure | null,
) {
	const count = player.queue.tracks.length;
	return buildQueueConfirmPrompt({
		content: `Clear **${count}** queued ${count === 1 ? "track" : "tracks"}?`,
		confirmLabel: "Clear",
		kind: "clear",
		userId,
		track,
	});
}

export async function runClearPrefix(message: Message): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	if (player.queue.tracks.length === 0) {
		await message.reply({ content: "There are no songs in the queue." });
		return;
	}
	await message.reply(
		clearPrompt(player, message.author.id, player.queue.current),
	);
}

export async function runClearSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	if (player.queue.tracks.length === 0) {
		await interaction.reply({
			content: "There are no songs in the queue.",
			flags: MessageFlags.Ephemeral,
		});
		return;
	}
	await interaction.reply({
		...clearPrompt(player, interaction.user.id, player.queue.current),
		flags: MessageFlags.Ephemeral,
	});
}
