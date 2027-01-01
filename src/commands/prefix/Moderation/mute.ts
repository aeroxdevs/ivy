import type { PrefixCommand } from "@/types/commands";
import { runModerationPrefix } from "@/utils/moderation/moderation";

export default {
	permission: "staff",
	aliases: ["timeout"],

	async execute(message, args) {
		await runModerationPrefix("mute", message, args);
	},
} satisfies PrefixCommand;
