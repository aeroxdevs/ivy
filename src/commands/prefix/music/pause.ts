import type { PrefixCommand } from "@/types/commands";
import { runPausePrefix } from "@/utils/music/pause";

export default {
	async execute(message) {
		await runPausePrefix(message);
	},
} satisfies PrefixCommand;
