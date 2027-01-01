import type { Client } from "discord.js";
import type { NodeStructure, Ready } from "hoshimi";
import logger from "@/utils/core/logger";

export default {
	execute(
		_client: Client,
		node: NodeStructure,
		retries: number,
		payload: Ready,
	) {
		logger.success("Lavalink node ready", {
			node: node.id,
			retries,
			resumed: payload.resumed,
		});
	},
};
