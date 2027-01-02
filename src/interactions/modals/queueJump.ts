import { MessageFlags } from "discord.js";
import type { ModalHandler } from "@/types/interactions";
import { buildQueueMessage, queueTotalPages } from "@/utils/music/queue";
import { requireMusicInteraction } from "@/utils/music/shared";

export default {
	async execute(interaction, params, client) {
		const ownerId = params[0];
		if (ownerId && ownerId !== interaction.user.id) {
			await interaction.reply({
				content: "Only the person who ran this command can use this modal.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}
		const player = await requireMusicInteraction(interaction, client);
		if (!player?.queue.current) return;

		const totalPages = queueTotalPages(player.queue.tracks.length);
		const page = Number(interaction.fields.getTextInputValue("page").trim());
		if (!Number.isInteger(page) || page < 1 || page > totalPages) {
			await interaction.reply({
				content: `Enter a page from 1 to ${totalPages}.`,
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const payload = buildQueueMessage(player, page, ownerId);
		if (interaction.isFromMessage()) {
			await interaction.update(payload);
			return;
		}
		await interaction.reply(payload);
	},
} satisfies ModalHandler;
