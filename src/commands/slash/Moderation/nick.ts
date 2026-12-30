import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runNickSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("nick")
		.setDescription(translate("en-US", "nick.description"))
		.setDescriptionLocalizations(localize("nick.description"))
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription(translate("en-US", "moderation.userOption"))
				.setDescriptionLocalizations(localize("moderation.userOption"))
				.setRequired(true),
		)
		.addStringOption((option) =>
			option
				.setName("nickname")
				.setDescription(translate("en-US", "nick.nameOption"))
				.setDescriptionLocalizations(localize("nick.nameOption"))
				.setMaxLength(32),
		),

	permission: "staff",

	async execute(interaction) {
		await runNickSlash(interaction);
	},
} satisfies SlashCommand;
