import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { lookupInstagramProfile } from "@/services/instagram";
import type { SlashCommand } from "@/types/commands";
import { renderInstagramCard } from "@/utils/instagramCard";

export default {
	data: new SlashCommandBuilder()
		.setName("iglookup")
		.setDescription("View information about an Instagram profile")
		.addStringOption((option) =>
			option
				.setName("user")
				.setDescription("Instagram username or profile link")
				.setRequired(true),
		),

	async execute(interaction) {
		const query = interaction.options.getString("user", true).trim();
		await interaction.deferReply();

		const profile = await lookupInstagramProfile(query);

		if (!profile) {
			await interaction.editReply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Instagram profile not found"),
				],
			});
			return;
		}

		const card = await renderInstagramCard(profile);
		const name = `${profile.username}.png`;
		await interaction.editReply({
			content: `**${profile.fullName || profile.username}**'s Instagram Card!`,
			files: [{ attachment: card, name }],
		});
	},
} satisfies SlashCommand;
