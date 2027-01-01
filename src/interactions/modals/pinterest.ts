import { EmbedBuilder, MessageFlags } from "discord.js";
import type { ModalHandler } from "@/types/interactions";
import {
	buildPinterestPayload,
	getPinterestSession,
} from "@/utils/social/pinterest/index";

export default {
	async execute(interaction, params) {
		const [sessionId, action] = params;
		if (action !== "page" || !sessionId) return;

		const session = getPinterestSession(sessionId);
		if (!session) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription(
							"This Pinterest search expired. Run the command again.",
						),
				],
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		if (session.userId !== interaction.user.id) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("This is not your Pinterest search."),
				],
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const total = session.pins.length;
		const raw = interaction.fields.getTextInputValue("page").trim();
		const page = Number(raw);
		if (!Number.isInteger(page) || page < 1 || page > total) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription(`Enter a page number from 1 to ${total}.`),
				],
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		session.page = page - 1;
		await interaction.deferUpdate();
		try {
			const payload = await buildPinterestPayload(session);
			await interaction.editReply(payload);
		} catch {
			await interaction.followUp({
				content: "Could not load that Pinterest image. Try again.",
				flags: MessageFlags.Ephemeral,
			});
		}
	},
} satisfies ModalHandler;
