import type { PrefixCommand } from "@/types/commands";
import { runSkipPrefix } from "@/utils/music/skip";

export default {
	async execute(message, args) {
		await runSkipPrefix(message, args);
	},
} satisfies PrefixCommand;
