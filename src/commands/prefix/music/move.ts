import type { PrefixCommand } from "@/types/commands";
import { runMovePrefix } from "@/utils/music/move";

export default {
	async execute(message, args) {
		await runMovePrefix(message, args);
	},
} satisfies PrefixCommand;
