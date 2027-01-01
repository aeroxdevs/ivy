import type { Client } from "discord.js";
import type { NodeDestroyInfo, NodeStructure } from "hoshimi";
import logger from "@/utils/core/logger";

export default {
	execute(_client: Client, node: NodeStructure, destroy: NodeDestroyInfo) {
		logger.warn("Lavalink node destroyed", {
			node: node.id,
			code: destroy.code,
			reason: destroy.reason,
		});
	},
};
