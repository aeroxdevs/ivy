import type { Client } from "discord.js";
import type { NodeStructure } from "hoshimi";
import logger from "@/utils/core/logger";

export default {
	execute(
		_client: Client,
		node: NodeStructure,
		retriesLeft: number,
		delay: number,
	) {
		logger.warn("Lavalink node reconnecting", {
			node: node.id,
			retriesLeft,
			delay,
		});
	},
};
