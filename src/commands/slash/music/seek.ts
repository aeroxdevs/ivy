import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runSeekSlash } from "@/utils/music/seek";

export default {
	data: new SlashCommandBuilder()
		.setName("seek")
		.setDescription("Seek to a position in the current track")
		.addStringOption((option) =>
			option
				.setName("time")
				.setDescription("Seconds or timestamp like 1:30 or 1:02:03")
				.setRequired(true),
		),

	async execute(interaction) {
		await runSeekSlash(interaction);
	},
} satisfies SlashCommand;
