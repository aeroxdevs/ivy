import {
	type ColorResolvable,
	EmbedBuilder,
	SlashCommandBuilder,
} from "discord.js";
import { isLocale, LOCALE_NAMES, LOCALES, localize, translate } from "@/i18n";
import { changeLocale, resolveLocale } from "@/services/locale";
import type { SlashCommand } from "@/types/commands";

export default {
	data: new SlashCommandBuilder()
		.setName("language")
		.setDescription(translate("en-US", "language.description"))
		.setDescriptionLocalizations(localize("language.description"))
		.addStringOption((opt) =>
			opt
				.setName("language")
				.setDescription(translate("en-US", "language.option"))
				.setDescriptionLocalizations(localize("language.option"))
				.addChoices(
					...LOCALES.map((locale) => ({
						name: LOCALE_NAMES[locale],
						value: locale,
					})),
				),
		),

	permission: "admin",

	async execute(interaction) {
		const current = await resolveLocale(interaction.guildId);

		const reply = (color: ColorResolvable, description: string) =>
			interaction.reply({
				embeds: [
					new EmbedBuilder().setColor(color).setDescription(description),
				],
			});

		if (!interaction.guildId) {
			return reply("Red", translate(current, "error.guildOnly"));
		}

		const choice = interaction.options.getString("language");

		if (!choice) {
			return reply(
				"Blue",
				translate(current, "language.current", {
					language: LOCALE_NAMES[current],
				}),
			);
		}

		if (!isLocale(choice)) {
			return reply("Red", translate(current, "language.invalid"));
		}

		await changeLocale(choice, interaction.guildId);

		return reply(
			"Green",
			translate(choice, "language.updated", { language: LOCALE_NAMES[choice] }),
		);
	},
} satisfies SlashCommand;
