import { type Client, MessageFlags } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { clearNowplaying, sendToPlayerChannel } from "@/utils/music/events";
import { buildNotice } from "@/utils/music/ui";

export default {
	async execute(client: Client, player: PlayerStructure) {
		await clearNowplaying(client, player);
		await sendToPlayerChannel(client, player, {
			components: [buildNotice("Queue Ended", "Left the voice channel.")],
			flags: MessageFlags.IsComponentsV2,
		});
		await player.destroy();
	},
};
