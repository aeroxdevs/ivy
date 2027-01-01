import type { Client } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { clearNowplaying } from "@/utils/music/events";

export default {
	async execute(_client: Client, player: PlayerStructure) {
		await clearNowplaying(_client, player);
	},
};
