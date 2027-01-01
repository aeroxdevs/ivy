import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runShuffleSlash } from "@/utils/music/shuffle";

export default {
	data: new SlashCommandBuilder()
		.setName("shuffle")
		.setDescription("Shuffle the music queue"),

	async execute(interaction) {
		await runShuffleSlash(interaction);
	},
} satisfies SlashCommand;
