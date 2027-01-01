import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runSkipSlash } from "@/utils/music/skip";

export default {
	data: new SlashCommandBuilder()
		.setName("skip")
		.setDescription("Skip to a song in the queue")
		.addIntegerOption((option) =>
			option
				.setName("position")
				.setDescription("Position in the queue (default 1)")
				.setMinValue(1),
		),

	async execute(interaction) {
		await runSkipSlash(interaction);
	},
} satisfies SlashCommand;
