import type { PrefixCommand } from "@/types/commands";
import { runShufflePrefix } from "@/utils/music/shuffle";

export default {
	async execute(message) {
		await runShufflePrefix(message);
	},
} satisfies PrefixCommand;
