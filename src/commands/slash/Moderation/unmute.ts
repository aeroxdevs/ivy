import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runModerationSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("unmute")
		.setDescription("Remove a timeout from a member")
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription("User to moderate")
				.setRequired(true),
		),

	permission: "staff",

	async execute(interaction) {
		await runModerationSlash("unmute", interaction);
	},
} satisfies SlashCommand;
