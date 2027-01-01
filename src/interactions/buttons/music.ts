import { MessageFlags } from "discord.js";
import { LoopMode } from "hoshimi";
import type { ButtonHandler } from "@/types/interactions";
import { artworkColor } from "@/utils/music/color";
import { voiceError } from "@/utils/music/shared";
import {
	buildNotice,
	buildNowPlaying,
	trackLinkedLabel,
} from "@/utils/music/ui";

const NO_PLAYER = "There is no music playing in this server.";
const EPHEMERAL = MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral;

function toggleLoopMode(mode: LoopMode): LoopMode {
	return mode === LoopMode.Off ? LoopMode.Track : LoopMode.Off;
}

export default {
	async execute(interaction, params, client) {
		const [action = ""] = params;
		const guild = interaction.guild;
		if (!guild) {
			await interaction.reply({
				content: "This button can only be used in a server.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const member = await guild.members
			.fetch(interaction.user.id)
			.catch(() => null);
		if (!member) {
			await interaction.reply({
				content: "This button can only be used in a server.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}
		const accessError = await voiceError(client, member);
		if (accessError) {
			await interaction.reply({
				components: [buildNotice("", accessError)],
				flags: EPHEMERAL,
			});
			return;
		}

		const player = client.lavalink.playerManager.get(guild.id);
		if (!player?.queue.current) {
			await interaction.reply({
				content: NO_PLAYER,
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const fail = async (message: string) => {
			await interaction
				.followUp({
					components: [buildNotice("", message)],
					flags: EPHEMERAL,
				})
				.catch(() => {});
		};

		if (action === "stop") {
			await interaction.deferUpdate();
			try {
				await player.stop({
					destroy: true,
					clearQueue: true,
					leaveVoice: true,
				});
			} catch {
				await fail("Could not stop playback.");
				return;
			}
			await interaction
				.editReply({
					components: [
						buildNotice("", "Playback stopped and left the voice channel."),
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
				let requeued = false;
				try {
					await player.queue.unshift(current);
					requeued = true;
					await player.skip();
				} catch {
					if (requeued && player.queue.tracks[0] === current) {
						await player.queue
							.remove((t, index) => index === 0 && t === current)
							.catch(() => {});
					}
					await fail("Could not skip the track.");
					return;
				}
				await interaction
					.followUp({
						components: [
							buildNotice(
								"",
								`Skipped directly to ${trackLinkedLabel(current)}`,
							),
						],
						flags: EPHEMERAL,
					})
					.catch(() => {});
				return;
			}
			if (player.queue.isEmpty()) {
				await interaction.deferUpdate();
				try {
					await player.stop({
						destroy: true,
						clearQueue: true,
						leaveVoice: true,
					});
				} catch {
					await fail("Could not stop playback.");
					return;
				}
				await interaction
					.editReply({
						components: [
							buildNotice(
								"",
								"Queue ended. Playback stopped and left the voice channel.",
							),
						],
						flags: MessageFlags.IsComponentsV2,
					})
					.catch(() => {});
				return;
			}
			const next = player.queue.tracks[0] ?? null;
			await interaction.deferUpdate();
			try {
				await player.skip();
			} catch {
				await fail("Could not skip the track.");
				return;
			}
			await interaction
				.followUp({
					components: [
						buildNotice(
							"",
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

		if (action !== "toggle" && action !== "loop") return;

		await interaction.deferUpdate();
		try {
			if (action === "toggle") {
				await player.setPaused(!player.paused);
			} else {
				player.setLoop(toggleLoopMode(player.loop));
			}
		} catch {
			await fail(
				action === "toggle"
					? "Could not change the playback state."
					: "Could not change the loop mode.",
			);
			return;
		}

		const track = player.queue.current;
		if (!track) {
			await fail(NO_PLAYER);
			return;
		}
		const accent = await artworkColor(track.info.artworkUrl);
		if (player.queue.current !== track) return;
		await interaction
			.editReply({
				components: [
					buildNowPlaying(track, {
						accent,
						paused: player.paused,
						loop: player.loop,
					}),
				],
				flags: MessageFlags.IsComponentsV2,
			})
			.catch(() => {});

		const notice =
			action === "toggle"
				? { prefix: player.paused ? "Paused" : "Resumed" }
				: {
						prefix: "Loop",
						message:
							player.loop === LoopMode.Track
								? "Looping the current track."
								: "Loop disabled.",
					};
		const message =
			notice.message ?? `${notice.prefix} ${trackLinkedLabel(track)}`;
		await interaction
			.followUp({
				components: [buildNotice("", message)],
				flags: EPHEMERAL,
			})
			.catch(() => {});
	},
} satisfies ButtonHandler;
