import type { Client, Message, SendableChannels } from "discord.js";
import type { PlayerStructure, TrackStructure } from "hoshimi";

const NOWPLAYING_KEY = "nowplaying";
type NowplayingRef = { channelId: string; messageId: string };

export function trackLabel(track: TrackStructure | null): string {
	if (!track) return "Unknown track";
	const title = track.info.title || "Unknown title";
	const author = track.info.author ? ` by ${track.info.author}` : "";
	return `**${title}**${author}`;
}

export function trackRequester(track: TrackStructure | null): string {
	const requester = track?.requester as
		| { id?: string; username?: string }
		| undefined;
	if (requester?.id) return `<@${requester.id}>`;
	if (requester?.username) return requester.username;
	return "Unknown";
}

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
	content: string,
): Promise<void> {
	const channel = resolvePlayerChannel(client, player);
	if (!channel) return;
	try {
		await channel.send({ content });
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
	content: string,
): Promise<void> {
	const channel = resolvePlayerChannel(client, player);
	if (!channel) return;
	await clearNowplaying(client, player);
	try {
		const message: Message = await channel.send({ content });
		await player.data.set(NOWPLAYING_KEY, {
			channelId: message.channelId,
			messageId: message.id,
		});
	} catch {
		// Missing permissions or deleted channel;
	}
}
