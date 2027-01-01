import { EmbedBuilder, MessageFlags } from "discord.js";
import { getLastMessageUrl, resolveUser } from "@/services/userinfo";
import type { PrefixCommand } from "@/types/commands";
import { buildUserInfoContainer } from "@/utils/utility/userinfo";

export default {
	aliases: ["ui"],

	async execute(message, args, client) {
		if (!message.guild) return;

		const query = args.join(" ").trim() || message.author;
		const resolved = await resolveUser(client, message.guild, query);

		if (!resolved) {
			await message.reply({
				embeds: [
					new EmbedBuilder().setColor("Red").setDescription("User not found"),
				],
			});
			return;
		}

		const lastMessageUrl = resolved.member
			? await getLastMessageUrl(message.guild.id, resolved.user.id)
			: null;

		await message.reply({
			components: [buildUserInfoContainer({ ...resolved, lastMessageUrl })],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies PrefixCommand;
