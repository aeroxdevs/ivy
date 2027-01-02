import { MessageFlags } from "discord.js";
import type { PrefixCommand } from "@/types/commands";
import { buildPingContainer, getDbLatency } from "@/utils/utility/ping";

export default {
	async execute(message, _args, client) {
		const websocketLatency = Math.round(client.ws.ping);
		await message.reply({
			components: [
				buildPingContainer(
					websocketLatency,
					await getDbLatency(),
					message.author.id,
				),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	},
} satisfies PrefixCommand;
