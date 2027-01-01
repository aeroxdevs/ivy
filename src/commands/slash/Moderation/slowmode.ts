import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runSlowmodeSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("slowmode")
		.setDescription("Set channel slowmode duration")
		.addStringOption((option) =>
			option
				.setName("time")
				.setDescription("Duration like 0, off, 10s, 5m, or 1h (max 6h)")
				.setRequired(true),
		),

	permission: "staff",

	async execute(interaction) {
		await runSlowmodeSlash(interaction);
	},
} satisfies SlashCommand;
