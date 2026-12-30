import { SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import type { SlashCommand } from "@/types/commands";
import { runRoleSlash } from "@/utils/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("role")
		.setDescription(translate("en-US", "role.description"))
		.setDescriptionLocalizations(localize("role.description"))
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription(translate("en-US", "moderation.userOption"))
				.setDescriptionLocalizations(localize("moderation.userOption"))
				.setRequired(true),
		)
		.addRoleOption((option) =>
			option
				.setName("role")
				.setDescription(translate("en-US", "role.roleOption"))
				.setDescriptionLocalizations(localize("role.roleOption"))
				.setRequired(true),
		),

	permission: "staff",

	async execute(interaction) {
		await runRoleSlash(interaction);
	},
} satisfies SlashCommand;
