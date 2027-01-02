import { MessageFlags } from "discord.js";
import type { ModalHandler } from "@/types/interactions";
import { buildQueueMessage } from "@/utils/music/queue";
import { requireMusicInteraction } from "@/utils/music/shared";
import { trackIdentity } from "@/utils/music/ui";

export default {
	async execute(interaction, params, client) {
		const [rawIndex = "", rawPage = "1", key = "", ownerId] = params;
		if (ownerId && ownerId !== interaction.user.id) {
			await interaction.reply({
				content: "Only the person who ran this command can use this modal.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}
		const index = Number(rawIndex);
		const page = Number(rawPage) || 1;
		const player = await requireMusicInteraction(interaction, client);
		if (!player?.queue.current) return;

		const tracks = player.queue.tracks;
		const track = tracks[index];
		if (
			!Number.isInteger(index) ||
			index < 0 ||
			index >= tracks.length ||
			!track ||
			trackIdentity(track) !== key
		) {
			await interaction.reply({
				content: "That track is no longer in the queue.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const position = Number(
			interaction.fields.getTextInputValue("position").trim(),
		);
		if (
			!Number.isInteger(position) ||
			position < 1 ||
			position > tracks.length
		) {
			await interaction.reply({
				content: `Enter a position from 1 to ${tracks.length}.`,
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		if (interaction.isFromMessage()) {
			await interaction.deferUpdate();
			try {
				await player.queue.move(track, position - 1);
				await interaction.editReply(buildQueueMessage(player, page, ownerId));
			} catch {
				await interaction
					.editReply(buildQueueMessage(player, page, ownerId))
					.catch(() => {});
				await interaction
					.followUp({
						content: "Could not update the queue.",
						flags: MessageFlags.Ephemeral,
					})
					.catch(() => {});
			}
			return;
		}

		await interaction.deferReply();
		try {
			await player.queue.move(track, position - 1);
			await interaction.editReply(buildQueueMessage(player, page, ownerId));
		} catch {
			await interaction.editReply({ content: "Could not update the queue." });
		}
	},
} satisfies ModalHandler;
