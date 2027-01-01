import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runReverseSlash } from "@/utils/music/reverse";

export default {
	data: new SlashCommandBuilder()
		.setName("reverse")
		.setDescription("Reverse the music queue"),

	async execute(interaction) {
		await runReverseSlash(interaction);
	},
} satisfies SlashCommand;
