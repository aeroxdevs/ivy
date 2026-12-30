import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runSlowmodeSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("slowmode")
		.setDescription(translate("en-US", "slowmode.description"))
		.setDescriptionLocalizations(localize("slowmode.description"))
		.addStringOption((option) =>
			option
				.setName("time")
				.setDescription(translate("en-US", "slowmode.timeOption"))
				.setDescriptionLocalizations(localize("slowmode.timeOption"))
				.setRequired(true),
		),

	permission: "staff",

	async execute(interaction) {
		await runSlowmodeSlash(interaction);
	},
} satisfies SlashCommand;
