import { EmbedBuilder, MessageFlags } from "discord.js";
import type { PrefixCommand } from "@/types/commands";
import { errorContainer } from "@/utils/core/components";
import {
	buildPinterestContainer,
	buildPinterestLoadingContainer,
	createPinterestSession,
	PinterestError,
	searchPinterest,
	startPinterestLoading,
} from "@/utils/pinterest";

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
			components: [buildPinterestLoadingContainer(query)],
			flags: MessageFlags.IsComponentsV2,
		});
		const stopLoading = startPinterestLoading((frame) =>
			loading.edit({
				components: [buildPinterestLoadingContainer(query, frame)],
				flags: MessageFlags.IsComponentsV2,
			}),
		);

		try {
			const pins = await searchPinterest(query);
			await stopLoading();

			if (pins.length === 0) {
				await loading.edit({
					components: [errorContainer("No Pinterest results found")],
					flags: MessageFlags.IsComponentsV2,
				});
				return;
			}

			const session = createPinterestSession(message.author.id, query, pins);
			await loading.edit({
				components: [buildPinterestContainer(session)],
				flags: MessageFlags.IsComponentsV2,
			});
		} catch (error) {
			await stopLoading();
			const text =
				error instanceof PinterestError
					? "Pinterest is busy right now. Try again in a moment."
					: "Could not search Pinterest right now.";
			await loading.edit({
				components: [errorContainer(text)],
				flags: MessageFlags.IsComponentsV2,
			});
		}
	},
} satisfies PrefixCommand;
