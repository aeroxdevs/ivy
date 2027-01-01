import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runChannelToggleSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("hide")
		.setDescription("Hide the current channel from @everyone"),

	permission: "staff",

	async execute(interaction) {
		await runChannelToggleSlash("hide", interaction);
	},
} satisfies SlashCommand;
