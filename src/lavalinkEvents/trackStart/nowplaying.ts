import { type Client, Colors, MessageFlags } from "discord.js";
import type { PlayerStructure, TrackStartEvent, TrackStructure } from "hoshimi";
import { ensureBotCanSpeak } from "@/utils/core/voice";
import { artworkColor } from "@/utils/music/color";
import { sendNowplaying, sendToPlayerChannel } from "@/utils/music/events";
import { buildNotice, buildNowPlaying } from "@/utils/music/ui";

const startIds = new WeakMap<PlayerStructure, number>();

export default {
	async execute(
		client: Client,
		player: PlayerStructure,
		track: TrackStructure | null,
		_payload: TrackStartEvent,
	) {
		const startId = (startIds.get(player) ?? 0) + 1;
		startIds.set(player, startId);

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
		const isStillCurrent = () =>
			startIds.get(player) === startId && player.queue.current === track;
		if (!isStillCurrent()) return;
		const accent = await artworkColor(track.info.artworkUrl);
		if (!isStillCurrent()) return;
		void sendNowplaying(
			client,
			player,
			{
				components: [
					buildNowPlaying(track, {
						accent,
						paused: player.paused,
						loop: player.loop,
					}),
				],
				flags: MessageFlags.IsComponentsV2,
			},
			isStillCurrent,
		);
	},
};
