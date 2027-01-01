import type { Client, VoiceState } from "discord.js";
import { unsuppressOnStage } from "@/utils/core/voice";

export default {
	async execute(oldState: VoiceState, newState: VoiceState, client: Client) {
		if (newState.id !== client.user?.id) return;
		if (oldState.channelId === newState.channelId) return;
		await unsuppressOnStage(newState);
	},
};
