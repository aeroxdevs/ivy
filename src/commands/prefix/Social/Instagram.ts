import { EmbedBuilder } from "discord.js";
import { lookupInstagramProfile } from "@/services/instagram";
import type { PrefixCommand } from "@/types/commands";
import { renderInstagramCard } from "@/utils/instagramCard";

export default {
	aliases: ["iglookup", "igl"],

	async execute(message, args) {
		const query = args.join(" ").trim();

		if (!query) {
			await message.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Use `iglookup <Instagram username or link>`."),
				],
			});
			return;
		}

		const profile = await lookupInstagramProfile(query);

		if (!profile) {
			await message.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Instagram profile not found"),
				],
			});
			return;
		}

		const card = await renderInstagramCard(profile);
		const name = `${profile.username}.png`;
		await message.reply({
			content: `**${profile.fullName || profile.username}**'s Instagram Card!`,
			files: [{ attachment: card, name }],
		});
	},
} satisfies PrefixCommand;
