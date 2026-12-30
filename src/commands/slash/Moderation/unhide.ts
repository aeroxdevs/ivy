import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runChannelToggleSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("unhide")
		.setDescription(translate("en-US", "unhide.description"))
		.setDescriptionLocalizations(localize("unhide.description")),

	permission: "staff",

	async execute(interaction) {
		await runChannelToggleSlash("unhide", interaction);
	},
} satisfies SlashCommand;
