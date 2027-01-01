import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { buildServerInfoContainer } from "@/utils/utility/serverinfo";

export default {
	data: new SlashCommandBuilder()
		.setName("serverinfo")
		.setDescription("View information about this server"),

	async execute(interaction) {
		if (!interaction.guild) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("This command can only be used in servers."),
				],
			});
			return;
		}

		await interaction.reply({
			components: [buildServerInfoContainer(interaction.guild)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
