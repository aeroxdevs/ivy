import type { PrefixCommand } from "@/types/commands";
import { runRoleplayPrefix } from "@/utils/roleplay";

export default {
	async execute(message, args) {
		await runRoleplayPrefix("nervous", message, args);
	},
} satisfies PrefixCommand;
