import type { PrefixCommand } from "@/types/commands";
import { runSlowmodePrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",

	async execute(message, args) {
		await runSlowmodePrefix(message, args);
	},
} satisfies PrefixCommand;
