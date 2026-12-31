import type { PrefixCommand } from "@/types/commands";
import { runUserImagePrefix } from "@/utils/utility";

export default {
	async execute(message, args) {
		await runUserImagePrefix("avatar", message, args);
	},
} satisfies PrefixCommand;
