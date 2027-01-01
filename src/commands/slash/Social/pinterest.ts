import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { errorContainer } from "@/utils/core/components";
import {
	buildPinterestContainer,
	buildPinterestLoadingContainer,
	createPinterestSession,
	PinterestError,
	searchPinterest,
	startPinterestLoading,
} from "@/utils/pinterest";

export default {
	data: new SlashCommandBuilder()
		.setName("pinterest")
		.setDescription("Search Pinterest for images")
		.addStringOption((option) =>
			option
				.setName("search")
				.setDescription("What to search for")
				.setRequired(true)
				.setMaxLength(100),
		),

	async execute(interaction) {
		const query = interaction.options.getString("search", true).trim();
		if (!query) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Use `/pinterest search:<query>`."),
				],
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		await interaction.reply({
			components: [buildPinterestLoadingContainer(query)],
			flags: MessageFlags.IsComponentsV2,
		});
		const stopLoading = startPinterestLoading((frame) =>
			interaction.editReply({
				components: [buildPinterestLoadingContainer(query, frame)],
				flags: MessageFlags.IsComponentsV2,
			}),
		);

		try {
			const pins = await searchPinterest(query);
			await stopLoading();

			if (pins.length === 0) {
				await interaction.editReply({
					components: [errorContainer("No Pinterest results found")],
					flags: MessageFlags.IsComponentsV2,
				});
				return;
			}

			const session = createPinterestSession(interaction.user.id, query, pins);
			await interaction.editReply({
				components: [buildPinterestContainer(session)],
				flags: MessageFlags.IsComponentsV2,
			});
		} catch (error) {
			await stopLoading();
			const message =
				error instanceof PinterestError
					? "Pinterest is busy right now. Try again in a moment."
					: "Could not search Pinterest right now.";
			await interaction.editReply({
				components: [errorContainer(message)],
				flags: MessageFlags.IsComponentsV2,
			});
		}
	},
} satisfies SlashCommand;
