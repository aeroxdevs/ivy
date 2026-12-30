import { MessageFlags } from "discord.js";
import { resolveLocale } from "@/services/locale";
import type { StringSelectMenuHandler } from "@/types/interactions";
import {
	buildHelpCategoryContainer,
	buildHelpHomeContainer,
	HELP_CATEGORIES,
	type HelpCategory,
	helpBannerFiles,
} from "@/utils/help";

export default {
	async execute(interaction) {
		if (!interaction.isStringSelectMenu()) return;

		await interaction.deferUpdate();

		const locale = await resolveLocale(interaction.guildId);
		const value = interaction.values[0];
		const isCategory = value in HELP_CATEGORIES;
		const files = isCategory ? [] : helpBannerFiles();

		const container = isCategory
			? buildHelpCategoryContainer(value as HelpCategory, locale)
			: buildHelpHomeContainer(locale, files.length > 0);

		await interaction.editReply({
			components: [container],
			files,
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies StringSelectMenuHandler;
