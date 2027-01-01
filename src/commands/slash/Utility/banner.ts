import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runUserImageSlash } from "@/utils/utility/utility";

export default {
	data: new SlashCommandBuilder()
		.setName("banner")
		.setDescription("View a user's banner")
		.addUserOption((option) =>
			option.setName("user").setDescription("User to view"),
		),

	async execute(interaction) {
		await runUserImageSlash("banner", interaction);
	},
} satisfies SlashCommand;
