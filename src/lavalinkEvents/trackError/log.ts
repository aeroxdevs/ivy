import { type Client, Colors, MessageFlags } from "discord.js";
import type {
	PlayerStructure,
	TrackExceptionEvent,
	TrackStructure,
} from "hoshimi";
import { sendToPlayerChannel } from "@/utils/music/events";
import { buildNotice, trackLinkedLabel } from "@/utils/music/ui";

export default {
	execute(
		client: Client,
		player: PlayerStructure,
		track: TrackStructure | null,
		payload: TrackExceptionEvent,
	) {
		void sendToPlayerChannel(client, player, {
			components: [
				buildNotice(
					"Playback Error",
					`Failed to play ${trackLinkedLabel(track)}: ${payload.exception?.message ?? "Unknown error"}`,
					Colors.Red,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
};
