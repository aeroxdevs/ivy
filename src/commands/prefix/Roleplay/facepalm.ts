import type { PrefixCommand } from "@/types/commands";
import { runRoleplayPrefix } from "@/utils/roleplay";

export default {
	async execute(message, args) {
		await runRoleplayPrefix("facepalm", message, args);
	},
} satisfies PrefixCommand;
