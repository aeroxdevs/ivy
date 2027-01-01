import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runModerationSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("ban")
		.setDescription("Ban a user from the server")
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription("User to moderate")
				.setRequired(true),
		)
		.addStringOption((option) =>
			option.setName("reason").setDescription("Reason (optional)"),
		),

	permission: "staff",

	async execute(interaction) {
		await runModerationSlash("ban", interaction);
	},
} satisfies SlashCommand;
