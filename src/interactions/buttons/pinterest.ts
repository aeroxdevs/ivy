import {
	ActionRowBuilder,
	EmbedBuilder,
	MessageFlags,
	ModalBuilder,
	TextInputBuilder,
	TextInputStyle,
} from "discord.js";
import type { ButtonHandler } from "@/types/interactions";
import {
	buildPinterestContainer,
	getPinterestSession,
	pinterestPageModalId,
} from "@/utils/pinterest";

export default {
	async execute(interaction, params) {
		const [sessionId, action] = params;
		if (!sessionId) return;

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

		if (action === "sort") {
			const total = session.pins.length;
			const modal = new ModalBuilder()
				.setCustomId(pinterestPageModalId(session.id))
				.setTitle("Go to page")
				.addComponents(
					new ActionRowBuilder<TextInputBuilder>().addComponents(
						new TextInputBuilder()
							.setCustomId("page")
							.setLabel(`Page number (1-${total})`)
							.setStyle(TextInputStyle.Short)
							.setRequired(true)
							.setMaxLength(String(total).length),
					),
				);
			await interaction.showModal(modal);
			return;
		}

		if (action === "delete") {
			await interaction.deferUpdate();
			await interaction.message.delete().catch(() => {});
			return;
		}

		const total = session.pins.length;
		if (action === "prev") session.page = Math.max(0, session.page - 1);
		else if (action === "next")
			session.page = Math.min(total - 1, session.page + 1);
		else return;

		await interaction.deferUpdate();
		await interaction.editReply({
			components: [buildPinterestContainer(session)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies ButtonHandler;
