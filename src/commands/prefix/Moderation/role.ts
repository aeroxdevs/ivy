import type { PrefixCommand } from "@/types/commands";
import { runRolePrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",

	async execute(message, args) {
		await runRolePrefix(message, args);
	},
} satisfies PrefixCommand;
