import { MessageFlags, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { buildHelpHomeContainer, helpBannerFiles } from "@/utils/utility/help";

export default {
	data: new SlashCommandBuilder()
		.setName("help")
		.setDescription("View the command list"),

	async execute(interaction) {
		const files = helpBannerFiles();

		await interaction.reply({
			components: [
				buildHelpHomeContainer(files.length > 0, interaction.user.id),
			],
			files,
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
