import { MessageFlags } from "discord.js";
import { resolveLocale } from "@/services/locale";
import { resolvePrefix } from "@/services/prefix";
import type { Event } from "@/types/events";
import { buildPrefixMentionContainer } from "@/utils/prefix";

export default {
	async execute(message, client) {
		if (message.author.bot || !message.guild) return;

		const botId = client.user?.id;
		if (!botId || message.reference) return;

		const content = message.content.trim();
		if (content !== `<@${botId}>` && content !== `<@!${botId}>`) return;

		const prefix = await resolvePrefix(message.guildId);
		if (message.content.startsWith(prefix)) return;

		const locale = await resolveLocale(message.guildId);

		await message.reply({
			components: [
				buildPrefixMentionContainer(
					message.author.id,
					message.guild.name,
					prefix,
					locale,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies Event<"messageCreate">;
