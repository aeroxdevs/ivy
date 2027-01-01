import type { Client } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { clearNowplaying } from "@/utils/music/events";

export default {
	async execute(client: Client, player: PlayerStructure) {
		await clearNowplaying(client, player);
	},
};
