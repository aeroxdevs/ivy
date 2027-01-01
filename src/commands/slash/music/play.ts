import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runPlaySlash } from "@/utils/music/play";

export default {
	data: new SlashCommandBuilder()
		.setName("play")
		.setDescription("Play a song or playlist")
		.addStringOption((option) =>
			option
				.setName("query")
				.setDescription("Song name, URL, or playlist")
				.setRequired(true),
		),

	async execute(interaction) {
		await runPlaySlash(interaction);
	},
} satisfies SlashCommand;
