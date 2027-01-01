import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runChannelToggleSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("unhide")
		.setDescription("Unhide the current channel for @everyone"),

	permission: "staff",

	async execute(interaction) {
		await runChannelToggleSlash("unhide", interaction);
	},
} satisfies SlashCommand;
