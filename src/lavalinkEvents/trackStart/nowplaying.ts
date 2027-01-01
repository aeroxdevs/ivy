import type { Client } from "discord.js";
import type { PlayerStructure, TrackStartEvent, TrackStructure } from "hoshimi";
import {
	sendNowplaying,
	sendToPlayerChannel,
	trackLabel,
	trackRequester,
} from "@/utils/music/events";
import { formatDuration } from "@/utils/music/shared";
import { ensureBotCanSpeak } from "@/utils/voice";

export default {
	async execute(
		client: Client,
		player: PlayerStructure,
		track: TrackStructure | null,
		_payload: TrackStartEvent,
	) {
		const speakCheck = await ensureBotCanSpeak(client, player.guildId);
		if (!speakCheck.success) {
			await sendToPlayerChannel(
				client,
				player,
				speakCheck.message ?? "I can't speak in this voice channel.",
			);
			await player.destroy();
			return;
		}

		if (!track) return;
		const lines = [
			`Now playing: ${trackLabel(track)}`,
			`Duration: ${formatDuration(track.info.length)} - Requested by ${trackRequester(track)}`,
		];
		void sendNowplaying(client, player, lines.join("\n"));
	},
};
