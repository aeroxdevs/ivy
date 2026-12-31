import { Colors, EmbedBuilder, MessageFlags } from "discord.js";
import { lookupRobloxUser } from "@/services/roblox";
import type { PrefixCommand } from "@/types/commands";
import { baseContainer, MediaGallery, TextDisplay } from "@/utils/components";
import { renderRobloxCard } from "@/utils/robloxCard";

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
			components: [
				baseContainer(
					[
						TextDisplay(`**${user.displayName || user.name}**'s Roblox Card!`),
						MediaGallery([`attachment://${name}`]),
					],
					Colors.White,
				),
			],
			files: [{ attachment: card, name }],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies PrefixCommand;
