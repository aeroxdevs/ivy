import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runPauseSlash } from "@/utils/music/pause";

export default {
	data: new SlashCommandBuilder()
		.setName("pause")
		.setDescription("Pause the current music"),

	async execute(interaction) {
		await runPauseSlash(interaction);
	},
} satisfies SlashCommand;
