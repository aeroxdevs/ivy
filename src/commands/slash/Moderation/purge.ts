import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runPurgeSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("purge")
		.setDescription("Delete up to 100 recent messages")
		.addIntegerOption((option) =>
			option
				.setName("amount")
				.setDescription("Number of messages to delete (1-100)")
				.setMinValue(1)
				.setMaxValue(100)
				.setRequired(true),
		)
		.addUserOption((option) =>
			option.setName("user").setDescription("User to moderate"),
		),

	permission: "staff",

	async execute(interaction) {
		await runPurgeSlash(interaction);
	},
} satisfies SlashCommand;
