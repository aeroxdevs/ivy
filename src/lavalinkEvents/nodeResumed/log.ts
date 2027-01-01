import type { Client } from "discord.js";
import type { LavalinkPlayer, NodeStructure } from "hoshimi";
import logger from "@/utils/core/logger";

export default {
	execute(_client: Client, node: NodeStructure, players: LavalinkPlayer[]) {
		logger.success("Lavalink node resumed", {
			node: node.id,
			players: players.length,
		});
	},
};
