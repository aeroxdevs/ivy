import { ChannelType, type Client, PermissionFlagsBits } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { unsuppressOnStage } from "@/utils/core/voice";

export default {
	async execute(client: Client, player: PlayerStructure) {
		const guild = client.guilds.cache.get(player.guildId);
		if (!guild || !player.voiceId) return;
		const channel = guild.channels.cache.get(player.voiceId);
		if (channel?.type !== ChannelType.GuildStageVoice) return;

		const me =
			guild.members.me ?? (await guild.members.fetchMe().catch(() => null));
		if (!me?.voice.suppress) return;
		if (!channel.permissionsFor(me)?.has(PermissionFlagsBits.MuteMembers)) {
			return;
		}
		await unsuppressOnStage(me.voice);
	},
};
