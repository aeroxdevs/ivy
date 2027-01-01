import type { Client } from "discord.js";
import type {
	PlayerStructure,
	TrackExceptionEvent,
	TrackStructure,
} from "hoshimi";
import { sendToPlayerChannel, trackLabel } from "@/utils/music/events";

export default {
	execute(
		client: Client,
		player: PlayerStructure,
		track: TrackStructure | null,
		payload: TrackExceptionEvent,
	) {
		void sendToPlayerChannel(
			client,
			player,
			`Failed to play ${trackLabel(track)}: ${payload.exception?.message ?? "Unknown error"}`,
		);
	},
};
