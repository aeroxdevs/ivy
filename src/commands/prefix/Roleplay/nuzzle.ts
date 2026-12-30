import type { PrefixCommand } from "@/types/commands";
import { runRoleplayPrefix } from "@/utils/roleplay";

export default {
	async execute(message, args) {
		await runRoleplayPrefix("nuzzle", message, args);
	},
} satisfies PrefixCommand;
