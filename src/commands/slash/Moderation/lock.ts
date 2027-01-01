import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runChannelToggleSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("lock")
		.setDescription("Lock the current channel for @everyone"),

	permission: "staff",

	async execute(interaction) {
		await runChannelToggleSlash("lock", interaction);
	},
} satisfies SlashCommand;
