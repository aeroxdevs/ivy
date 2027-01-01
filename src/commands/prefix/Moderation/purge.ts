import type { PrefixCommand } from "@/types/commands";
import { runPurgePrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",

	async execute(message, args) {
		await runPurgePrefix(message, args);
	},
} satisfies PrefixCommand;
