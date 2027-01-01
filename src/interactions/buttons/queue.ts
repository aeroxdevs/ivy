import type { ButtonHandler } from "@/types/interactions";
import {
	paginateQueue,
	queueContent,
	queuePaginationRow,
	queueTargetPage,
} from "@/utils/music/queue";

export default {
	async execute(interaction, params, client) {
		const [action = "", current = "1"] = params;
		const guildId = interaction.guildId;
		const player = guildId
			? client.lavalink.playerManager.get(guildId)
			: undefined;
		if (!player?.queue.current) {
			await interaction.update({
				content: "There is no music playing in this server.",
				components: [],
			});
			return;
		}
		const lines = player.queue.tracks.map(
			(track, index) =>
				`${index + 1}. ${track.info.title} - ${track.info.author}`,
		);
		const currentPage = Number(current) || 1;
		const { totalPages } = paginateQueue(lines, currentPage);
		const target = queueTargetPage(action, currentPage, totalPages);
		const { page, totalPages: pages, pageLines } = paginateQueue(lines, target);
		await interaction.update({
			content: queueContent(pageLines),
			components: [queuePaginationRow(page, pages)],
		});
	},
} satisfies ButtonHandler;
