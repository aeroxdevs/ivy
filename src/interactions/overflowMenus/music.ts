import { MessageFlags } from "discord.js";
import { LoopMode } from "hoshimi";
import type { OverflowMenuHandler } from "@/types/interactions";
import { artworkColor } from "@/utils/music/color";
import { loopModeFromKey } from "@/utils/music/loop";
import { buildQueueConfirmPrompt } from "@/utils/music/queue";
import { voiceError } from "@/utils/music/shared";
import { buildNotice, buildNowPlaying } from "@/utils/music/ui";

const NO_PLAYER = "There is no music playing in this server.";
const EPHEMERAL = MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral;

const LOOP_MESSAGES: Record<LoopMode, string> = {
	[LoopMode.Off]: "Loop disabled.",
	[LoopMode.Track]: "Looping the current track.",
	[LoopMode.Queue]: "Looping the queue.",
};

export default {
	async execute(interaction, params, client) {
		const [action = "", key = ""] = params;
		const guild = interaction.guild;
		if (!guild) {
			await interaction.reply({
				content: "This menu can only be used in a server.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}
		const member = await guild.members
			.fetch(interaction.user.id)
			.catch(() => null);
		if (!member) {
			await interaction.reply({
				content: "This menu can only be used in a server.",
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
