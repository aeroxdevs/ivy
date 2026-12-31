import { MessageFlags, SlashCommandBuilder } from "discord.js";
import type { SlashCommand } from "@/types/commands";
import { buildPingContainer } from "@/utils/ping";

export default {
	data: new SlashCommandBuilder()
		.setName("ping")
		.setDescription("Check the bot latency"),

	async execute(interaction) {
		const websocketLatency = Math.round(interaction.client.ws.ping);

		await interaction.reply({
			components: [buildPingContainer(websocketLatency)],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies SlashCommand;
