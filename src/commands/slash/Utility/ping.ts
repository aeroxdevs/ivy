import { MessageFlags, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { buildPingContainer, getDbLatency } from "@/utils/utility/ping";

export default {
	data: new SlashCommandBuilder()
		.setName("ping")
		.setDescription("Check the bot latency"),

	async execute(interaction) {
		const websocketLatency = Math.round(interaction.client.ws.ping);

		await interaction.reply({
			components: [
				buildPingContainer(
					websocketLatency,
					await getDbLatency(),
					interaction.user.id,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
