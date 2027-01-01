import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runNickSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("nick")
		.setDescription("Change or reset a member's nickname")
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription("User to moderate")
				.setRequired(true),
		)
		.addStringOption((option) =>
			option
				.setName("nickname")
				.setDescription("New nickname (leave empty to reset)")
				.setMaxLength(32),
		),

	permission: "staff",

	async execute(interaction) {
		await runNickSlash(interaction);
	},
} satisfies SlashCommand;
