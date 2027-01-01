import type { PrefixCommand } from "@/types/commands";
import { runRoleplayPrefix } from "@/utils/roleplay/roleplay";

export default {
	async execute(message, args) {
		await runRoleplayPrefix("slap", message, args);
	},
} satisfies PrefixCommand;
