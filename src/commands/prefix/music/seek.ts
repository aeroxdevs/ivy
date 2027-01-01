import type { PrefixCommand } from "@/types/commands";
import { runSeekPrefix } from "@/utils/music/seek";

export default {
	async execute(message, args) {
		await runSeekPrefix(message, args);
	},
} satisfies PrefixCommand;
