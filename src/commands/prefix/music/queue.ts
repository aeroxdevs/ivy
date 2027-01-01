import type { PrefixCommand } from "@/types/commands";
import { runQueuePrefix } from "@/utils/music/queue";

export default {
	async execute(message, args) {
		await runQueuePrefix(message, args);
	},
} satisfies PrefixCommand;
