import { MessageFlags } from "discord.js";
import type { PrefixCommand } from "@/types/commands";
import { buildServerInfoContainer } from "@/utils/utility/serverinfo";

export default {
	aliases: ["si"],

	async execute(message) {
		if (!message.guild) return;

		await message.reply({
			components: [buildServerInfoContainer(message.guild)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies PrefixCommand;
