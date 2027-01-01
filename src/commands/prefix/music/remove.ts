import type { PrefixCommand } from "@/types/commands";
import { runRemovePrefix } from "@/utils/music/remove";

export default {
	async execute(message, args) {
		await runRemovePrefix(message, args);
	},
} satisfies PrefixCommand;
