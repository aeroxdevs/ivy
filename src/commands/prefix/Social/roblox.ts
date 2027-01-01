import { EmbedBuilder } from "discord.js";
import type { PrefixCommand } from "@/types/commands";
import { lookupRobloxUser } from "@/utils/social/roblox";
import { renderRobloxCard } from "@/utils/social/robloxCard";

export default {
	aliases: ["rbxlookup", "rl"],

	async execute(message, args) {
		const username = args.join(" ").trim();

		if (!username) {
			await message.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Use `rbxlookup <Roblox username>`."),
				],
			});
			return;
		}

		const user = await lookupRobloxUser(username);

		if (!user) {
			await message.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription("Roblox user not found"),
				],
			});
			return;
		}

		const card = await renderRobloxCard(user);
		const name = `${user.name}.png`;
		await message.reply({
			content: `**${user.displayName || user.name}**'s Roblox Card!`,
			files: [{ attachment: card, name }],
		});
	},
} satisfies PrefixCommand;
