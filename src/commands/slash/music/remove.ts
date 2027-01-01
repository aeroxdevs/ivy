import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runRemoveSlash } from "@/utils/music/remove";

export default {
	data: new SlashCommandBuilder()
		.setName("remove")
		.setDescription("Remove a song from the queue")
		.addIntegerOption((option) =>
			option
				.setName("position")
				.setDescription("Position in the queue")
				.setMinValue(1)
				.setRequired(true),
		),

	async execute(interaction) {
		await runRemoveSlash(interaction);
	},
} satisfies SlashCommand;
