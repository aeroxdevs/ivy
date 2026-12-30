import { Colors, type ContainerBuilder } from "discord.js";
import {
	baseContainer,
	baseSection,
	secondaryButton,
	TextDisplay,
} from "@/utils/components";

export const PING_REFRESH_ID = "ping:refresh";

export function buildPingContainer(websocketLatency: number): ContainerBuilder {
	return baseContainer(
		[
			baseSection(
				[
					TextDisplay(
						`My **websocket** latency is **${websocketLatency}** ms.`,
					),
				],
				secondaryButton("Refresh", PING_REFRESH_ID),
			),
		],
		Colors.White,
	);
}
