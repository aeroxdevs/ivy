import type { Client } from "discord.js";
import type { NodeStructure } from "hoshimi";
import logger from "@/utils/core/logger";

export default {
	execute(_client: Client, node: NodeStructure) {
		logger.info("Lavalink node created", { node: node.id });
	},
};
