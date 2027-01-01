import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runQueueSlash } from "@/utils/music/queue";

export default {
	data: new SlashCommandBuilder()
		.setName("queue")
		.setDescription("View the current music queue")
		.addIntegerOption((option) =>
			option.setName("page").setDescription("Page number").setMinValue(1),
		),

	async execute(interaction) {
		await runQueueSlash(interaction);
	},
} satisfies SlashCommand;
