import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runLoopSlash } from "@/utils/music/loop";

export default {
	data: new SlashCommandBuilder()
		.setName("loop")
		.setDescription("Set the loop mode"),

	async execute(interaction) {
		await runLoopSlash(interaction);
	},
} satisfies SlashCommand;
