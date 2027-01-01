import type { PrefixCommand } from "@/types/commands";
import { runResumePrefix } from "@/utils/music/resume";

export default {
	async execute(message) {
		await runResumePrefix(message);
	},
} satisfies PrefixCommand;
