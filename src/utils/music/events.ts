import type { Client, Message, SendableChannels } from "discord.js";
import { MessageFlags } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import { artworkColor } from "./color";
import type { MusicPayload } from "./shared";
import { buildNowPlaying } from "./ui";

const NOWPLAYING_KEY = "nowplaying";
type NowplayingRef = { channelId: string; messageId: string };

export function resolvePlayerChannel(
	client: Client,
	player: PlayerStructure,
): SendableChannels | null {
	const channelId = player.textId;
	if (!channelId) return null;
	const channel = client.channels.cache.get(channelId);
	if (!channel?.isSendable()) return null;
	return channel;
}

export async function sendToPlayerChannel(
	client: Client,
	player: PlayerStructure,
	payload: MusicPayload,
): Promise<void> {
	const channel = resolvePlayerChannel(client, player);
	if (!channel) return;
	try {
		await channel.send(payload);
	} catch {
		// Missing permissions or deleted channel;
	}
}

export async function clearNowplaying(
	client: Client,
	player: PlayerStructure,
): Promise<void> {
	const ref = (await player.data.get(NOWPLAYING_KEY)) as
		| NowplayingRef
		| undefined;
	await player.data.delete(NOWPLAYING_KEY);
	if (!ref) return;
	const channel = client.channels.cache.get(ref.channelId);
	if (!channel?.isTextBased() || !("messages" in channel)) return;
	await channel.messages.delete(ref.messageId).catch(() => {});
}

export async function sendNowplaying(
	client: Client,
	player: PlayerStructure,
	payload: MusicPayload,
	isStillCurrent?: () => boolean,
): Promise<void> {
	const channel = resolvePlayerChannel(client, player);
	if (!channel) return;
	await clearNowplaying(client, player);
	if (isStillCurrent && !isStillCurrent()) return;
	try {
		const message: Message = await channel.send(payload);
		if (isStillCurrent && !isStillCurrent()) {
			await message.delete().catch(() => {});
			return;
		}
		await player.data.set(NOWPLAYING_KEY, {
			channelId: message.channelId,
			messageId: message.id,
		});
	} catch {
		// Missing permissions or deleted channel;
	}
}

export async function refreshNowplaying(
	client: Client,
	player: PlayerStructure,
): Promise<void> {
	const ref = (await player.data.get(NOWPLAYING_KEY)) as
		| NowplayingRef
		| undefined;
	const track = player.queue.current;
	if (!ref || !track) return;
	const channel = client.channels.cache.get(ref.channelId);
	if (!channel?.isTextBased() || !("messages" in channel)) return;
	const message = await channel.messages.fetch(ref.messageId).catch(() => null);
	if (!message) return;
	const accent = await artworkColor(track.info.artworkUrl);
	const latestRef = (await player.data.get(NOWPLAYING_KEY)) as
		| NowplayingRef
		| undefined;
	if (player.queue.current !== track || latestRef?.messageId !== ref.messageId)
		return;
	await message
		.edit({
			components: [
				buildNowPlaying(track, {
					accent,
					paused: player.paused,
					loop: player.loop,
				}),
			],
			flags: MessageFlags.IsComponentsV2,
		})
		.catch(() => {});
}
