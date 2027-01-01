import { MessageFlags } from "discord.js";
import { LoopMode } from "hoshimi";
import type { ButtonHandler } from "@/types/interactions";
import { artworkColor } from "@/utils/music/color";
import {
	buildNotice,
	buildNowPlaying,
	trackLinkedLabel,
} from "@/utils/music/ui";

const NO_PLAYER = "There is no music playing in this server.";
const EPHEMERAL = MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral;

function toggleLoopMode(mode: LoopMode): LoopMode {
	return mode === LoopMode.Track ? LoopMode.Off : LoopMode.Track;
}

export default {
	async execute(interaction, params, client) {
		const [action = ""] = params;
		const player = interaction.guildId
			? client.lavalink.playerManager.get(interaction.guildId)
			: undefined;

		if (!player?.queue.current) {
			await interaction.reply({
				content: NO_PLAYER,
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		if (action === "stop") {
			await interaction.deferUpdate();
			await player
				.stop({ destroy: true, clearQueue: true, leaveVoice: true })
				.catch(() => {});
			await interaction
				.editReply({
					components: [
						buildNotice(
							"Stopped",
							"Playback stopped and left the voice channel.",
						),
					],
					flags: MessageFlags.IsComponentsV2,
				})
				.catch(() => {});
			return;
		}

		if (action === "skip") {
			const current = player.queue.current;
			if (player.loop === LoopMode.Track && current) {
				await interaction.deferUpdate();
				await player.queue.unshift(current).catch(() => {});
				await player.skip().catch(() => {});
				await interaction
					.followUp({
						components: [
							buildNotice(
								"Skipped",
								`Skipped directly to ${trackLinkedLabel(current)}`,
							),
						],
						flags: EPHEMERAL,
					})
					.catch(() => {});
				return;
			}
			const next = player.queue.isEmpty() ? null : player.queue.tracks[0];
			if (player.queue.isEmpty()) {
				await interaction.deferUpdate();
				await player
					.stop({ destroy: true, clearQueue: true, leaveVoice: true })
					.catch(() => {});
				await interaction
					.editReply({
						components: [
							buildNotice(
								"Stopped",
								"Queue ended. Playback stopped and left the voice channel.",
							),
						],
						flags: MessageFlags.IsComponentsV2,
					})
					.catch(() => {});
				return;
			}
			await interaction.deferUpdate();
			await player.skip().catch(() => {});
			await interaction
				.followUp({
					components: [
						buildNotice(
							"Skipped",
							next
								? `Skipped directly to ${trackLinkedLabel(next)}`
								: "Skipped the current track.",
						),
					],
					flags: EPHEMERAL,
				})
				.catch(() => {});
			return;
		}

		let notice: { prefix: string; message?: string } | null = null;
		if (action === "toggle") {
			await player.setPaused(!player.paused);
			notice = { prefix: player.paused ? "Paused" : "Resumed" };
		} else if (action === "loop") {
			player.setLoop(toggleLoopMode(player.loop));
			const looping = player.loop === LoopMode.Track;
			notice = {
				prefix: "Loop",
				message: looping ? "Looping the current track." : "Loop disabled.",
			};
		} else {
			return;
		}

		const track = player.queue.current;
		if (!track) {
			await interaction.reply({
				content: NO_PLAYER,
				flags: MessageFlags.Ephemeral,
			});
			return;
		}
		const accent = await artworkColor(track.info.artworkUrl);
		await interaction.update({
			components: [
				buildNowPlaying(track, {
					accent,
					paused: player.paused,
					loop: player.loop,
				}),
			],
			flags: MessageFlags.IsComponentsV2,
		});
		if (notice) {
			const message =
				notice.message ?? `${notice.prefix} ${trackLinkedLabel(track)}`;
			await interaction
				.followUp({
					components: [buildNotice(notice.prefix, message)],
					flags: EPHEMERAL,
				})
				.catch(() => {});
		}
	},
} satisfies ButtonHandler;
