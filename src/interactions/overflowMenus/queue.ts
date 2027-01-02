import {
	ActionRowBuilder,
	MessageFlags,
	ModalBuilder,
	TextInputBuilder,
	TextInputStyle,
} from "discord.js";
import type { OverflowMenuHandler } from "@/types/interactions";
import {
	buildQueueConfirmPrompt,
	buildQueueMessage,
} from "@/utils/music/queue";
import { requireMusicInteraction } from "@/utils/music/shared";
import { trackIdentity } from "@/utils/music/ui";

const ACTIONS = new Set(["play", "move", "remove"]);

export default {
	async execute(interaction, params, client) {
		const [action = "", rawIndex = "", rawPage = "1", key = "", itemOwnerId] =
			params;
		const isControl =
			action === "clear" || action === "reverse" || action === "shuffle";
		const ownerId = isControl ? key || undefined : itemOwnerId;
		if (ownerId && ownerId !== interaction.user.id) {
			await interaction.reply({
				content: "Only the person who ran this command can use this menu.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}
		const page = Number(rawPage) || 1;
		const player = await requireMusicInteraction(interaction, client);
		if (!player?.queue.current) return;

		if (action === "clear") {
			const count = player.queue.tracks.length;
			if (count === 0) {
				await interaction.reply({
					content: "The queue is already empty.",
					flags: MessageFlags.Ephemeral,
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
			return;
		}

		if (action === "reverse" || action === "shuffle") {
			await interaction.deferUpdate();
			try {
				if (action === "reverse") {
					const reversed = [...player.queue.tracks].reverse();
					await player.queue.splice(0, reversed.length, reversed);
				} else {
					await player.queue.shuffle();
				}
				await interaction.editReply(buildQueueMessage(player, page, ownerId));
			} catch {
				await interaction
					.editReply(buildQueueMessage(player, page, ownerId))
					.catch(() => {});
				await interaction
					.followUp({
						content: "Could not update the queue.",
						flags: MessageFlags.Ephemeral,
					})
					.catch(() => {});
			}
			return;
		}

		if (!ACTIONS.has(action)) {
			await interaction.reply({
				content: "That action is no longer available.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const index = Number(rawIndex);
		const tracks = player.queue.tracks;
		const track = tracks[index];
		if (
			!Number.isInteger(index) ||
			index < 0 ||
			index >= tracks.length ||
			!track ||
			trackIdentity(track) !== key
		) {
			await interaction.update(buildQueueMessage(player, page, ownerId));
			await interaction.followUp({
				content: "That track is no longer in the queue.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		if (action === "move") {
			const modal = new ModalBuilder()
				.setCustomId(
					`queueMove:${index}:${page}:${key}${ownerId ? `:${ownerId}` : ""}`,
				)
				.setTitle("Move track")
				.addComponents(
					new ActionRowBuilder<TextInputBuilder>().addComponents(
						new TextInputBuilder()
							.setCustomId("position")
							.setLabel(`New position (1-${tracks.length})`)
							.setStyle(TextInputStyle.Short)
							.setRequired(true)
							.setMaxLength(String(tracks.length).length),
					),
				);
			await interaction.showModal(modal);
			return;
		}

		await interaction.deferUpdate();
		try {
			// Re-find by identity: another interaction may have shifted or removed it.
			if (!player.queue.tracks.includes(track)) {
				await interaction.editReply(buildQueueMessage(player, page, ownerId));
				await interaction.followUp({
					content: "That track is no longer in the queue.",
					flags: MessageFlags.Ephemeral,
				});
				return;
			}

			if (action === "remove") {
				await player.queue.remove(track);
			} else {
				await player.queue.move(track, 0);
				await player.skip();
			}
			await interaction.editReply(buildQueueMessage(player, page, ownerId));
		} catch {
			await interaction
				.editReply(buildQueueMessage(player, page, ownerId))
				.catch(() => {});
			await interaction
				.followUp({
					content: "Could not update the queue.",
					flags: MessageFlags.Ephemeral,
				})
				.catch(() => {});
		}
	},
} satisfies OverflowMenuHandler;
