import { MessageFlags } from "discord.js";
import type { ButtonHandler } from "@/types/interactions";
import { buildPingContainer, getDbLatency } from "@/utils/utility/ping";

export default {
	async execute(interaction, params, client) {
		const ownerId = params[1];
		if (ownerId && ownerId !== interaction.user.id) {
			await interaction.reply({
				content: "Only the person who ran this command can use this button.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}
		const websocketLatency = Math.round(client.ws.ping);

		await interaction.update({
			components: [
				buildPingContainer(websocketLatency, await getDbLatency(), ownerId),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies ButtonHandler;
