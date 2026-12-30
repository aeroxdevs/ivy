import { EmbedBuilder } from "discord.js";
import { isLocale, LOCALE_NAMES, translate } from "@/i18n";
import { changeLocale, resolveLocale } from "@/services/locale";
import type { PrefixCommand } from "@/types/commands";

export default {
	permission: "admin",

	async execute(message, args) {
		if (!message.guildId) return;

		const current = await resolveLocale(message.guildId);

		const reply = (color: "Blue" | "Red" | "Green", description: string) =>
			message.reply({
				embeds: [
					new EmbedBuilder().setColor(color).setDescription(description),
				],
			});

		const choice = args[0];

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

		await changeLocale(choice, message.guildId);

		return reply(
			"Green",
			translate(choice, "language.updated", { language: LOCALE_NAMES[choice] }),
		);
	},
} satisfies PrefixCommand;
