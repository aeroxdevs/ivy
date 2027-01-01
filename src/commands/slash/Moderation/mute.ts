import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runModerationSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("mute")
		.setDescription("Timeout a member in the server")
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription("User to moderate")
				.setRequired(true),
		)
		.addStringOption((option) =>
			option
				.setName("time")
				.setDescription("Timeout duration, for example 10m, 1h, or 1d")
				.setRequired(true),
		)
		.addStringOption((option) =>
			option.setName("reason").setDescription("Reason (optional)"),
		),

	permission: "staff",

	async execute(interaction) {
		await runModerationSlash("mute", interaction);
	},
} satisfies SlashCommand;
