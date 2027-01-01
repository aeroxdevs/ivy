import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runResumeSlash } from "@/utils/music/resume";

export default {
	data: new SlashCommandBuilder()
		.setName("resume")
		.setDescription("Resume the paused music"),

	async execute(interaction) {
		await runResumeSlash(interaction);
	},
} satisfies SlashCommand;
