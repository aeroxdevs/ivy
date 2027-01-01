import type { PrefixCommand } from "@/types/commands";
import { runStopPrefix } from "@/utils/music/stop";

export default {
	async execute(message) {
		await runStopPrefix(message);
	},
} satisfies PrefixCommand;
