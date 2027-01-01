import { EmbedBuilder } from "discord.js";
import type { PrefixCommand } from "@/types/commands";
import {
	buildPinterestPayload,
	createPinterestSession,
	PinterestError,
	searchPinterest,
} from "@/utils/social/pinterest/index";

export default {
	async execute(message, args) {
		const query = args.join(" ").trim();
		if (!query) {
			await message.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Use `pinterest <search query>`."),
				],
			});
			return;
		}

		const loading = await message.reply({
			content: `Searching Pinterest for "${query.slice(0, 100)}"...`,
		});

		try {
			const pins = await searchPinterest(query);
			if (pins.length === 0) {
				await loading.edit({ content: "No Pinterest results found" });
				return;
			}

			const session = createPinterestSession(message.author.id, query, pins);
			const payload = await buildPinterestPayload(session);
			await loading.edit(payload);
		} catch (error) {
			const text =
				error instanceof PinterestError
					? "Pinterest is busy right now. Try again in a moment."
					: "Could not search Pinterest right now.";
			await loading.edit({ content: text }).catch(() => {});
		}
	},
} satisfies PrefixCommand;
