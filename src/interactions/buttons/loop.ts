import { MessageFlags } from "discord.js";
import type { ButtonHandler } from "@/types/interactions";
import { refreshNowplaying } from "@/utils/music/events";
import { buildLoopContainer, loopModeFromKey } from "@/utils/music/loop";
import { voiceError } from "@/utils/music/shared";
import { buildNotice } from "@/utils/music/ui";

const EPHEMERAL = MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral;

export default {
	async execute(interaction, params, client) {
		const mode = loopModeFromKey(params[1] ?? "");
		if (mode === null) return;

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
		await refreshNowplaying(client, player);
	},
} satisfies ButtonHandler;
