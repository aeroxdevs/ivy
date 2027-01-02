import { Colors, type ContainerBuilder } from "discord.js";
import mongoose from "mongoose";
import {
	baseContainer,
	baseSection,
	secondaryButton,
	TextDisplay,
} from "@/utils/core/components";

export const PING_REFRESH_ID = "ping:refresh";

export async function getDbLatency(): Promise<number | null> {
	const db = mongoose.connection.db;
	if (!db || mongoose.connection.readyState !== 1) return null;
	const start = performance.now();
	try {
		await db.admin().ping();
		return Math.round(performance.now() - start);
	} catch {
		return null;
	}
}

export function buildPingContainer(
	websocketLatency: number,
	dbLatency: number | null,
	ownerId?: string,
): ContainerBuilder {
	const customId = ownerId ? `${PING_REFRESH_ID}:${ownerId}` : PING_REFRESH_ID;
	return baseContainer(
		[
			baseSection(
				[
					TextDisplay(
						`My **websocket** latency is **${websocketLatency}** ms.\nMy **database** latency is **${dbLatency ?? "N/A"}** ms.`,
					),
				],
				secondaryButton("Refresh", customId),
			),
		],
		Colors.White,
	);
}
