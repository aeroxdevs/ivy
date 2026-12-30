import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runChannelToggleSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("hide")
		.setDescription(translate("en-US", "hide.description"))
		.setDescriptionLocalizations(localize("hide.description")),

	permission: "staff",

	async execute(interaction) {
		await runChannelToggleSlash("hide", interaction);
	},
} satisfies SlashCommand;
