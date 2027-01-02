import { MessageFlags } from "discord.js";
import type { StringSelectMenuHandler } from "@/types/interactions";
import {
	buildHelpCategoryContainer,
	buildHelpHomeContainer,
	HELP_CATEGORIES,
	type HelpCategory,
	helpBannerFiles,
} from "@/utils/utility/help";

export default {
	async execute(interaction, params) {
		if (!interaction.isStringSelectMenu()) return;

		const ownerId = params[1];
		if (ownerId && ownerId !== interaction.user.id) {
			await interaction.reply({
				content: "Only the person who ran this command can use this menu.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		await interaction.deferUpdate();

		const value = interaction.values[0];
		const isCategory = value in HELP_CATEGORIES;
		const files = isCategory ? [] : helpBannerFiles();

		const container = isCategory
			? buildHelpCategoryContainer(value as HelpCategory, ownerId)
			: buildHelpHomeContainer(files.length > 0, ownerId);

		await interaction.editReply({
			components: [container],
			files,
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies StringSelectMenuHandler;
