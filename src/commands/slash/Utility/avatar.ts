import { SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { runUserImageSlash } from "@/utils/utility/utility";

export default {
	data: new SlashCommandBuilder()
		.setName("avatar")
		.setDescription("View a user's avatar")
		.addUserOption((option) =>
			option.setName("user").setDescription("User to view"),
		),

	async execute(interaction) {
		await runUserImageSlash("avatar", interaction);
	},
} satisfies SlashCommand;
