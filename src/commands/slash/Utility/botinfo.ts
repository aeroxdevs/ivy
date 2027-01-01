import { MessageFlags, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { buildBotInfoContainer } from "@/utils/utility/botinfo";

export default {
	data: new SlashCommandBuilder()
		.setName("botinfo")
		.setDescription("View information about the bot"),

	async execute(interaction) {
		await interaction.reply({
			components: [buildBotInfoContainer(interaction.client)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
