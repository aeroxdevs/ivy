import type { PrefixCommand } from "@/types/commands";
import { runLoopPrefix } from "@/utils/music/loop";

export default {
	async execute(message) {
		await runLoopPrefix(message);
	},
} satisfies PrefixCommand;
