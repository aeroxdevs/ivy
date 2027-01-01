import { MessageFlags } from "discord.js";
import type { PrefixCommand } from "@/types/commands";
import { buildHelpHomeContainer, helpBannerFiles } from "@/utils/utility/help";

export default {
	async execute(message) {
		const files = helpBannerFiles();

		await message.reply({
			components: [buildHelpHomeContainer(files.length > 0)],
			files,
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies PrefixCommand;
