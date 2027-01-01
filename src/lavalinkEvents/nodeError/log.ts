import type { Client } from "discord.js";
import type { NodeStructure } from "hoshimi";
import logger from "@/utils/core/logger";

export default {
	execute(_client: Client, node: NodeStructure, error: unknown) {
		logger.error("Lavalink node error", {
			node: node.id,
			message: error instanceof Error ? error.message : String(error),
		});
	},
};
