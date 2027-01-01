import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runClearSlash } from "@/utils/music/clear";

export default {
	data: new SlashCommandBuilder()
		.setName("clear")
		.setDescription("Clear the music queue"),

	async execute(interaction) {
		await runClearSlash(interaction);
	},
} satisfies SlashCommand;
