import type { PrefixCommand } from "@/types/commands";
import { runModerationPrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",

	async execute(message, args) {
		await runModerationPrefix("kick", message, args);
	},
} satisfies PrefixCommand;
