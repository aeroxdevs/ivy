import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runChannelToggleSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("unlock")
		.setDescription(translate("en-US", "unlock.description"))
		.setDescriptionLocalizations(localize("unlock.description")),

	permission: "staff",

	async execute(interaction) {
		await runChannelToggleSlash("unlock", interaction);
	},
} satisfies SlashCommand;
