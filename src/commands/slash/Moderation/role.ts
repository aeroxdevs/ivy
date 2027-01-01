import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runRoleSlash } from "@/utils/moderation/moderation";

export default {
	data: new SlashCommandBuilder()
		.setName("role")
		.setDescription("Add or remove a role from a member")
		.addUserOption((option) =>
			option
				.setName("user")
				.setDescription("User to moderate")
				.setRequired(true),
		)
		.addRoleOption((option) =>
			option.setName("role").setDescription("Role to toggle").setRequired(true),
		),

	permission: "staff",

	async execute(interaction) {
		await runRoleSlash(interaction);
	},
} satisfies SlashCommand;
