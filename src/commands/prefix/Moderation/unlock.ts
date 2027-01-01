import type { PrefixCommand } from "@/types/commands";
import { runChannelTogglePrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",

	async execute(message) {
		await runChannelTogglePrefix("unlock", message);
	},
} satisfies PrefixCommand;
