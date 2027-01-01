import type { PrefixCommand } from "@/types/commands";
import { runModerationPrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",

	async execute(message, args) {
		await runModerationPrefix("unban", message, args);
	},
} satisfies PrefixCommand;
