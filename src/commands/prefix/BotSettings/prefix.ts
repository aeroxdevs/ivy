import { EmbedBuilder, MessageFlags, PermissionFlagsBits } from "discord.js";
import { changePrefix, resolvePrefix } from "@/services/prefix";
import type { PrefixCommand } from "@/types/commands";
import {
	buildPrefixChangedContainer,
	buildPrefixInfoContainer,
} from "@/utils/botsettings/prefix";
import { PREFIX_PATTERN } from "@/utils/botsettings/prefixValidation";

export default {
	async execute(message, args) {
		if (!message.guildId) return;

		const current = await resolvePrefix(message.guildId);

		const replyError = (description: string) =>
			message.reply({
				embeds: [
					new EmbedBuilder().setColor("Red").setDescription(description),
				],
			});

		if (args[0]?.toLowerCase() !== "set") {
			await message.reply({
				components: [buildPrefixInfoContainer(message.author.id, current)],
				flags: MessageFlags.IsComponentsV2,
			});
			return;
		}

		if (!message.member?.permissions.has(PermissionFlagsBits.ManageGuild)) {
			await replyError(
				"You need the Manage Server permission to change the prefix.",
			);
			return;
		}

		const value = args[1];
		if (!value) {
			await message.reply({
				embeds: [
					new EmbedBuilder()
						.setColor("Red")
						.setDescription(
							`Use \`${current}prefix set (prefix)\` to change the prefix.`,
						),
				],
			});
			return;
		}

		if (!PREFIX_PATTERN.test(value)) {
			await replyError("Prefix must be 1-10 characters with no spaces.");
			return;
		}

		await changePrefix(value, message.guildId);
		await message.reply({
			components: [buildPrefixChangedContainer(message.author.id, value)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies PrefixCommand;
