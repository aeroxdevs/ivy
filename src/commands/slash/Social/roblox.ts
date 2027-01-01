import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { lookupRobloxUser } from "@/utils/social/roblox";
import { renderRobloxCard } from "@/utils/social/robloxCard";

export default {
	data: new SlashCommandBuilder()
		.setName("roblox")
		.setDescription("View information about a Roblox user")
		.addStringOption((option) =>
			option
				.setName("user")
				.setDescription("Roblox username")
				.setRequired(true),
		),

	async execute(interaction) {
		const username = interaction.options.getString("user", true).trim();
		await interaction.deferReply();

		const user = await lookupRobloxUser(username);

		if (!user) {
			await interaction.editReply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Roblox user not found"),
				],
			});
			return;
		}

		const card = await renderRobloxCard(user);
		const name = `${user.name}.png`;
		await interaction.editReply({
			content: `**${user.displayName || user.name}**'s Roblox Card!`,
			files: [{ attachment: card, name }],
		});
	},
} satisfies SlashCommand;
