import type { ChatInputCommandInteraction, Message } from "discord.js";
import type { PlayerStructure } from "hoshimi";
import {
	fail,
	type MusicResult,
	prefixPlayer,
	prefixReply,
	slashPlayer,
	slashReply,
} from "./shared";

export function parseSeekPosition(input: string): number | null {
	const text = input.trim();
	if (!text) return null;

	if (/^\d+$/.test(text)) {
		return Number(text) * 1000;
	}

	const parts = text.split(":");
	if (parts.length < 2 || parts.length > 3) return null;
	if (parts.some((part) => !/^\d+$/.test(part))) return null;

	const numbers = parts.map(Number);
	const seconds =
		parts.length === 2
			? numbers[0] * 60 + numbers[1]
			: numbers[0] * 3600 + numbers[1] * 60 + numbers[2];
	return seconds * 1000;
}

function formatTimestamp(ms: number): string {
	const totalSeconds = Math.floor(ms / 1000);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;
	const pad = (value: number) => String(value).padStart(2, "0");
	return hours > 0
		? `${hours}:${pad(minutes)}:${pad(seconds)}`
		: `${minutes}:${pad(seconds)}`;
}

async function seekResult(
	player: PlayerStructure,
	input: string,
): Promise<MusicResult> {
	const track = player.queue.current;
	if (!track) return fail("There is no music playing in this server.");
	if (!track.info.isSeekable) {
		return fail("This track is not seekable.");
	}
	const position = parseSeekPosition(input);
	if (position === null) {
		return fail("Use seconds or a timestamp like `1:30` or `1:02:03`.");
	}
	if (position >= track.info.length) {
		return fail(
			`Position exceeds the track length (${formatTimestamp(track.info.length)}).`,
		);
	}
	await player.seek(position);
	return { ok: true, content: `Seeked to **${formatTimestamp(position)}**.` };
}

export async function runSeekPrefix(
	message: Message,
	args: string[],
): Promise<void> {
	const player = await prefixPlayer(message);
	if (!player) return;
	await prefixReply(message)(await seekResult(player, args.join(" ")));
}

export async function runSeekSlash(
	interaction: ChatInputCommandInteraction,
): Promise<void> {
	const player = await slashPlayer(interaction);
	if (!player) return;
	const input = interaction.options.getString("time", true);
	await slashReply(interaction)(await seekResult(player, input));
}
