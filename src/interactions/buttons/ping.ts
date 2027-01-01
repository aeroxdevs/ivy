import { MessageFlags } from "discord.js";
import type { ButtonHandler } from "@/types/interactions";
import { buildPingContainer, getDbLatency } from "@/utils/utility/ping";

export default {
	async execute(interaction, _params, client) {
		const websocketLatency = Math.round(client.ws.ping);

		await interaction.update({
			components: [buildPingContainer(websocketLatency, await getDbLatency())],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies ButtonHandler;
