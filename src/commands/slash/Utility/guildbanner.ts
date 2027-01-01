import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runGuildImageSlash } from "@/utils/utility/utility";

export default {
	data: new SlashCommandBuilder()
		.setName("guildbanner")
		.setDescription("View the server banner"),

	async execute(interaction) {
		await runGuildImageSlash("guildbanner", interaction);
	},
} satisfies SlashCommand;
