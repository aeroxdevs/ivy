import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runChannelToggleSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("lock")
		.setDescription(translate("en-US", "lock.description"))
		.setDescriptionLocalizations(localize("lock.description")),

	permission: "staff",

	async execute(interaction) {
		await runChannelToggleSlash("lock", interaction);
	},
} satisfies SlashCommand;
