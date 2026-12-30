import { Colors, type ContainerBuilder } from "discord.js";
import { translate, type Locale } from "@/i18n";
import {
	baseContainer,
	baseSection,
	secondaryButton,
	TextDisplay,
} from "@/utils/components";

export const PING_REFRESH_ID = "ping:refresh";

export function buildPingContainer(
	websocketLatency: number,
	locale: Locale,
): ContainerBuilder {
	return baseContainer(
		[
			baseSection(
				[
					TextDisplay(
						translate(locale, "ping.websocket", { latency: websocketLatency }),
					),
				],
				secondaryButton(translate(locale, "ping.refresh"), PING_REFRESH_ID),
			),
		],
		Colors.White,
	);
}
