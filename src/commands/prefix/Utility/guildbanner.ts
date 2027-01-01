import type { PrefixCommand } from "@/types/commands";
import { runGuildImagePrefix } from "@/utils/utility/utility";

export default {
	async execute(message) {
		await runGuildImagePrefix("guildbanner", message);
	},
} satisfies PrefixCommand;
