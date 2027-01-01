import { type Client, Colors, MessageFlags } from "discord.js";
import type { PlayerStructure, TrackStructure } from "hoshimi";
import { sendToPlayerChannel } from "@/utils/music/events";
import { buildNotice, trackLabel } from "@/utils/music/ui";

export default {
	execute(
		client: Client,
		player: PlayerStructure,
		track: TrackStructure | null,
	) {
		void sendToPlayerChannel(client, player, {
			components: [
				buildNotice(
					"Playback Error",
					`Track stuck: ${trackLabel(track)}`,
					Colors.Red,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
};
