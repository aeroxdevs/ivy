import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runPurgeSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("purge")
		.setDescription(translate("en-US", "purge.description"))
		.setDescriptionLocalizations(localize("purge.description"))
		.addIntegerOption((option) =>
			option
				.setName("amount")
				.setDescription(translate("en-US", "purge.amountOption"))
				.setDescriptionLocalizations(localize("purge.amountOption"))
				.setMinValue(1)
				.setMaxValue(100)
				.setRequired(true),
		)
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription(translate("en-US", "moderation.userOption"))
				.setDescriptionLocalizations(localize("moderation.userOption")),
		),

	permission: "staff",

	async execute(interaction) {
		await runPurgeSlash(interaction);
	},
} satisfies SlashCommand;
