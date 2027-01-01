import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import {
	type RoleplayCategory,
	runRoleplaySlash,
	SLASH_ROLEPLAY_CATEGORIES,
} from "@/utils/roleplay/roleplay";

const data = new SlashCommandBuilder()
	.setName("roleplay")
	.setDescription("Send a roleplay GIF");

for (const category of SLASH_ROLEPLAY_CATEGORIES) {
	data.addSubcommand((sub) =>
		sub
			.setName(category)
			.setDescription(`Send a ${category} GIF`)
			.addUserOption((option) =>
				option.setName("user").setDescription("User to use it on"),
			),
	);
}

export default {
	data,

	async execute(interaction) {
		const category = interaction.options.getSubcommand() as RoleplayCategory;
		await runRoleplaySlash(category, interaction);
	},
} satisfies SlashCommand;
