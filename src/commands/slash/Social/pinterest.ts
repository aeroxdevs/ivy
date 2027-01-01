import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import {
	buildPinterestPayload,
	createPinterestSession,
	PinterestError,
	searchPinterest,
} from "@/utils/social/pinterest/index";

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

		await interaction.deferReply();

		try {
			const pins = await searchPinterest(query);
			if (pins.length === 0) {
				await interaction.editReply({ content: "No Pinterest results found" });
				return;
			}

			const session = createPinterestSession(interaction.user.id, query, pins);
			const payload = await buildPinterestPayload(session);
			await interaction.editReply(payload);
		} catch (error) {
			const text =
				error instanceof PinterestError
					? "Pinterest is busy right now. Try again in a moment."
					: "Could not search Pinterest right now.";
			await interaction.editReply({ content: text });
		}
	},
} satisfies SlashCommand;
