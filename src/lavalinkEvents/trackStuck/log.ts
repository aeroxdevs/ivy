import type { Client } from "discord.js";
import type { PlayerStructure, TrackStructure } from "hoshimi";
import { sendToPlayerChannel, trackLabel } from "@/utils/music/events";

export default {
	execute(
		client: Client,
		player: PlayerStructure,
		track: TrackStructure | null,
	) {
		void sendToPlayerChannel(
			client,
			player,
			`Track stuck: ${trackLabel(track)}`,
		);
	},
};
