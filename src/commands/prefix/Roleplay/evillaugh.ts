import type { PrefixCommand } from "@/types/commands";
import { runRoleplayPrefix } from "@/utils/roleplay/roleplay";

export default {
	async execute(message, args) {
		await runRoleplayPrefix("evillaugh", message, args);
	},
} satisfies PrefixCommand;
