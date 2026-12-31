import type { PrefixCommand } from "@/types/commands";
import { runRoleplayPrefix } from "@/utils/roleplay";

export default {
	async execute(message, args) {
		await runRoleplayPrefix("cheers", message, args);
	},
} satisfies PrefixCommand;
