import type { PrefixCommand } from "@/types/commands";
import { runUserImagePrefix } from "@/utils/utility/utility";

export default {
	async execute(message, args) {
		await runUserImagePrefix("banner", message, args);
	},
} satisfies PrefixCommand;
