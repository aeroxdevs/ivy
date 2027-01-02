import { MessageFlags } from "discord.js";
import { LoopMode } from "hoshimi";
import type { OverflowMenuHandler } from "@/types/interactions";
import { artworkColor } from "@/utils/music/color";
import { loopModeFromKey } from "@/utils/music/loop";
import { buildQueueConfirmPrompt } from "@/utils/music/queue";
import { requireMusicInteraction } from "@/utils/music/shared";
import { buildNotice, buildNowPlaying } from "@/utils/music/ui";

const EPHEMERAL = MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral;

const LOOP_MESSAGES: Record<LoopMode, string> = {
	[LoopMode.Off]: "Loop disabled.",
	[LoopMode.Track]: "Looping the current track.",
	[LoopMode.Queue]: "Looping the queue.",
};

export default {
	async execute(interaction, params, client) {
		const [action = "", key = ""] = params;
		const player = await requireMusicInteraction(interaction, client);
		if (!player?.queue.current) return;

		if (action === "loop") {
			const mode = loopModeFromKey(key);
			if (mode === null) return;
			await interaction.deferUpdate();
			try {
				player.setLoop(mode);
			} catch {
				await interaction
					.followUp({
						components: [buildNotice("", "Could not change the loop mode.")],
						flags: EPHEMERAL,
					})
					.catch(() => {});
				return;
			}
			const track = player.queue.current;
			if (!track) return;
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
			await interaction
				.followUp({
					components: [buildNotice("", LOOP_MESSAGES[player.loop])],
					flags: EPHEMERAL,
				})
				.catch(() => {});
			return;
		}

		if (action === "shuffle") {
			if (player.queue.size < 2) {
				await interaction.reply({
					components: [
						buildNotice(
							"",
							"There are not enough songs in the queue to shuffle.",
						),
					],
					flags: EPHEMERAL,
				});
				return;
			}
			await interaction.deferReply({ flags: EPHEMERAL });
			try {
				await player.queue.shuffle();
			} catch {
				await interaction
					.editReply({
						components: [buildNotice("", "Could not shuffle the queue.")],
						flags: MessageFlags.IsComponentsV2,
					})
					.catch(() => {});
				return;
			}
			await interaction
				.editReply({
					components: [buildNotice("", "Shuffled the queue.")],
					flags: MessageFlags.IsComponentsV2,
				})
				.catch(() => {});
			return;
		}

		if (action === "clear") {
			const count = player.queue.tracks.length;
			if (count === 0) {
				await interaction.reply({
					components: [buildNotice("", "The queue is already empty.")],
					flags: EPHEMERAL,
				});
				return;
			}
			await interaction.reply({
				...buildQueueConfirmPrompt({
					content: `Clear **${count}** queued ${count === 1 ? "track" : "tracks"}?`,
					confirmLabel: "Clear",
					kind: "clear",
					userId: interaction.user.id,
					track: player.queue.current,
				}),
				flags: MessageFlags.Ephemeral,
			});
		}
	},
} satisfies OverflowMenuHandler;
