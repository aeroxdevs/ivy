import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runModerationSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("softban")
		.setDescription("Ban and unban a member to delete their messages")
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription("User to moderate")
				.setRequired(true),
		),

	permission: "staff",

	async execute(interaction) {
		await runModerationSlash("softban", interaction);
	},
} satisfies SlashCommand;
