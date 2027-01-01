import type { PrefixCommand } from "@/types/commands";
import { runClearPrefix } from "@/utils/music/clear";

export default {
	async execute(message) {
		await runClearPrefix(message);
	},
} satisfies PrefixCommand;
