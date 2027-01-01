import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runGuildImageSlash } from "@/utils/utility/utility";

export default {
	data: new SlashCommandBuilder()
		.setName("guildicon")
		.setDescription("View the server icon"),

	async execute(interaction) {
		await runGuildImageSlash("guildicon", interaction);
	},
} satisfies SlashCommand;
