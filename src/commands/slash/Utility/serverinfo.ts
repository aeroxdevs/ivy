import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from "discord.js";
import { localize, translate } from "@/i18n";
import { resolveLocale } from "@/services/locale";
import type { SlashCommand } from "@/types/commands";
import { buildServerInfoContainer } from "@/utils/serverinfo";

export default {
	data: new SlashCommandBuilder()
		.setName("serverinfo")
		.setDescription(translate("en-US", "serverinfo.description"))
		.setDescriptionLocalizations(localize("serverinfo.description")),

	async execute(interaction) {
		const locale = await resolveLocale(interaction.guildId);

		if (!interaction.guild) {
			await interaction.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription(translate(locale, "error.guildOnly")),
				],
			});
			return;
		}

		await interaction.reply({
			components: [buildServerInfoContainer(interaction.guild, locale)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
