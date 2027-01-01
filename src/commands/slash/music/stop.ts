import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runStopSlash } from "@/utils/music/stop";

export default {
	data: new SlashCommandBuilder()
		.setName("stop")
		.setDescription("Stop the music, clear the queue, and leave voice"),

	async execute(interaction) {
		await runStopSlash(interaction);
	},
} satisfies SlashCommand;
