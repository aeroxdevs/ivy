import { type Client, Colors, MessageFlags } from "discord.js";
import type { PlayerStructure, TrackStartEvent, TrackStructure } from "hoshimi";
import { ensureBotCanSpeak } from "@/utils/core/voice";
import { sendNowplaying, sendToPlayerChannel } from "@/utils/music/events";
import { buildNotice, buildNowPlaying } from "@/utils/music/ui";

export default {
	async execute(
		client: Client,
		player: PlayerStructure,
		track: TrackStructure | null,
		_payload: TrackStartEvent,
	) {
		const speakCheck = await ensureBotCanSpeak(client, player.guildId);
		if (!speakCheck.success) {
			await sendToPlayerChannel(client, player, {
				components: [
					buildNotice(
						"Voice Error",
						speakCheck.message ?? "I can't speak in this voice channel.",
						Colors.Red,
					),
				],
				flags: MessageFlags.IsComponentsV2,
			});
			await player.destroy();
			return;
		}

		if (!track) return;
		void sendNowplaying(client, player, {
			components: [buildNowPlaying(track)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
};
