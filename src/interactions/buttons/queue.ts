import {
	ActionRowBuilder,
	MessageFlags,
	ModalBuilder,
	TextInputBuilder,
	TextInputStyle,
} from "discord.js";
import type { ButtonHandler } from "@/types/interactions";
import {
	buildQueueMessage,
	queueTargetPage,
	queueTotalPages,
} from "@/utils/music/queue";
import { buildNotice, trackIdentity } from "@/utils/music/ui";

export default {
	async execute(interaction, params, client) {
		const [action = "", ...rest] = params;
		const guildId = interaction.guildId;
		const player = guildId
			? client.lavalink.playerManager.get(guildId)
			: undefined;

		if (action === "cancelclear" || action === "cancelstop") {
			const [userId = ""] = rest;
			if (userId !== interaction.user.id) {
				await interaction.reply({
					content: "This confirmation isn't for you.",
					flags: MessageFlags.Ephemeral,
				});
				return;
			}
			await interaction.update({ content: "Cancelled.", components: [] });
			return;
		}

		if (action === "confirmclear" || action === "confirmstop") {
			const [userId = "", key = ""] = rest;
			if (userId !== interaction.user.id) {
				await interaction.reply({
					content: "This confirmation isn't for you.",
					flags: MessageFlags.Ephemeral,
				});
				return;
			}
			if (!player?.queue.current) {
				await interaction.update({
					content: "There is no music playing in this server.",
					components: [],
				});
				return;
			}
			if (trackIdentity(player.queue.current) !== key) {
				await interaction.update({
					content: "This prompt is no longer valid.",
					components: [],
				});
				return;
			}
			await interaction.deferUpdate();
			try {
				if (action === "confirmstop") {
					await player.stop({
						destroy: true,
						clearQueue: true,
						leaveVoice: true,
					});
					await interaction.editReply({ content: "Stopped.", components: [] });
				} else {
					const removed = player.queue.tracks.length;
					await player.queue.clear();
					await interaction.editReply({
						content: `Cleared **${removed}** ${removed === 1 ? "track" : "tracks"} from the queue.`,
						components: [],
					});
				}
			} catch {
				await interaction
					.editReply({
						content: "Could not update the queue.",
						components: [],
					})
					.catch(() => {});
			}
			return;
		}

		if (!player?.queue.current) {
			await interaction.update({
				components: [
					buildNotice("Queue", "There is no music playing in this server."),
				],
				flags: MessageFlags.IsComponentsV2,
			});
			return;
		}

		const currentPage = Number(rest[0]) || 1;
		const totalPages = queueTotalPages(player.queue.tracks.length);
		if (action === "jump") {
			const modal = new ModalBuilder()
				.setCustomId("queueJump")
				.setTitle("Jump to page")
				.addComponents(
					new ActionRowBuilder<TextInputBuilder>().addComponents(
						new TextInputBuilder()
							.setCustomId("page")
							.setLabel(`Page (1-${totalPages})`)
							.setStyle(TextInputStyle.Short)
							.setRequired(true)
							.setMaxLength(Math.max(1, String(totalPages).length)),
					),
				);
			await interaction.showModal(modal);
			return;
		}

		const target = queueTargetPage(action, currentPage, totalPages);
		await interaction.update(buildQueueMessage(player, target));
	},
} satisfies ButtonHandler;
