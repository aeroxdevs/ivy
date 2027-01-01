import { MessageFlags } from "discord.js";
import type { ModalHandler } from "@/types/interactions";
import { buildQueueMessage, queueTotalPages } from "@/utils/music/queue";

export default {
	async execute(interaction, _params, client) {
		const guildId = interaction.guildId;
		const player = guildId
			? client.lavalink.playerManager.get(guildId)
			: undefined;
		if (!player?.queue.current) {
			await interaction.reply({
				content: "There is no music playing in this server.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const totalPages = queueTotalPages(player.queue.tracks.length);
		const page = Number(interaction.fields.getTextInputValue("page").trim());
		if (!Number.isInteger(page) || page < 1 || page > totalPages) {
			await interaction.reply({
				content: `Enter a page from 1 to ${totalPages}.`,
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const payload = buildQueueMessage(player, page);
		if (interaction.isFromMessage()) {
			await interaction.update(payload);
			return;
		}
		await interaction.reply(payload);
	},
} satisfies ModalHandler;
