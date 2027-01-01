import { MessageFlags } from "discord.js";
import type { ButtonHandler } from "@/types/interactions";
import { buildLoopContainer, loopModeFromKey } from "@/utils/music/loop";

export default {
	async execute(interaction, params, client) {
		const mode = loopModeFromKey(params[1] ?? "");
		if (mode === null) return;

		const player = interaction.guildId
			? client.lavalink.playerManager.get(interaction.guildId)
			: undefined;
		if (!player?.queue.current) {
			await interaction.reply({
				content: "There is no music playing in this server.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		player.setLoop(mode);
		await interaction.update({
			components: [buildLoopContainer(mode)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies ButtonHandler;
