import type { PrefixCommand } from "@/types/commands";
import { runNickPrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",

	async execute(message, args) {
		await runNickPrefix(message, args);
	},
} satisfies PrefixCommand;
