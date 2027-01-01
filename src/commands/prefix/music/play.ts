import type { PrefixCommand } from "@/types/commands";
import { runPlayPrefix } from "@/utils/music/play";

export default {
	async execute(message, args) {
		await runPlayPrefix(message, args);
	},
} satisfies PrefixCommand;
