import { MessageFlags } from "discord.js";
import type { ButtonHandler } from "@/types/interactions";
import { refreshNowplaying } from "@/utils/music/events";
import { buildLoopContainer, loopModeFromKey } from "@/utils/music/loop";
import { requireMusicInteraction } from "@/utils/music/shared";

export default {
	async execute(interaction, params, client) {
		const mode = loopModeFromKey(params[1] ?? "");
		if (mode === null) return;
		const ownerId = params[2];
		if (ownerId && ownerId !== interaction.user.id) {
			await interaction.reply({
				content: "Only the person who ran this command can use this button.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const player = await requireMusicInteraction(interaction, client);
		if (!player?.queue.current) return;

		player.setLoop(mode);
		await interaction.update({
			components: [buildLoopContainer(mode, ownerId)],
			flags: MessageFlags.IsComponentsV2,
		});
		await refreshNowplaying(client, player);
	},
} satisfies ButtonHandler;
