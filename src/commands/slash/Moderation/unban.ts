import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runModerationSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("unban")
		.setDescription("Unban a user from the server")
		.addStringOption((option) =>
			option
				.setName("user")
				.setDescription("User ID or mention")
				.setRequired(true),
		),

	permission: "staff",

	async execute(interaction) {
		await runModerationSlash("unban", interaction);
	},
} satisfies SlashCommand;
