import type { PrefixCommand } from "@/types/commands";
import { runReversePrefix } from "@/utils/music/reverse";

export default {
	async execute(message) {
		await runReversePrefix(message);
	},
} satisfies PrefixCommand;
