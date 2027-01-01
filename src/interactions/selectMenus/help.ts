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
	async execute(interaction) {
		if (!interaction.isStringSelectMenu()) return;

		await interaction.deferUpdate();

		const value = interaction.values[0];
		const isCategory = value in HELP_CATEGORIES;
		const files = isCategory ? [] : helpBannerFiles();

		const container = isCategory
			? buildHelpCategoryContainer(value as HelpCategory)
			: buildHelpHomeContainer(files.length > 0);

		await interaction.editReply({
			components: [container],
			files,
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies StringSelectMenuHandler;
