import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runMoveSlash } from "@/utils/music/move";

export default {
	data: new SlashCommandBuilder()
		.setName("move")
		.setDescription("Move a song in the queue")
		.addIntegerOption((option) =>
			option
				.setName("from")
				.setDescription("Current position in the queue")
				.setMinValue(1)
				.setRequired(true),
		)
		.addIntegerOption((option) =>
			option
				.setName("to")
				.setDescription("New position in the queue")
				.setMinValue(1)
				.setRequired(true),
		),

	async execute(interaction) {
		await runMoveSlash(interaction);
	},
} satisfies SlashCommand;
