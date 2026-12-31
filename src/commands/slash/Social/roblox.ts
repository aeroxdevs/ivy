import {
	Colors,
	EmbedBuilder,
	MessageFlags,
	SlashCommandBuilder,
} from "discord.js";
import { lookupRobloxUser } from "@/services/roblox";
import type { SlashCommand } from "@/types/commands";
import { baseContainer, MediaGallery, TextDisplay } from "@/utils/components";
import { renderRobloxCard } from "@/utils/robloxCard";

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
			components: [
				baseContainer(
					[
						TextDisplay(`**${user.displayName || user.name}**'s Roblox Card!`),
						MediaGallery([`attachment://${name}`]),
					],
					Colors.White,
				),
			],
			files: [{ attachment: card, name }],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
