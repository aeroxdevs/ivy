import {
	type ActionRowBuilder,
	type ButtonBuilder,
	Colors,
	type ContainerBuilder,
	type OverflowMenuBuilder,
} from "discord.js";
import {
	baseContainer,
	baseSection,
	type ContainerChild,
	Separator,
	TextDisplay,
	Thumbnail,
} from "@/utils/core/components";
import { formatDuration } from "./shared";

export interface TrackLike {
	encoded?: string | null;
	info: {
		title?: string | null;
		author?: string | null;
		uri?: string | null;
		length?: number | null;
		artworkUrl?: string | null;
		isStream?: boolean | null;
	};
	requester?: unknown;
}

const MAX_TITLE = 100;
const MAX_AUTHOR = 60;

function sanitize(value: string): string {
	return value
		.replace(/\s+/g, " ")
		.trim()
		.replace(/@(everyone|here)/gi, "@\u200b$1")
		.replace(/<(@[!&]?)/g, "<\u200b$1")
		.replace(/([\\*_~`|>])/g, "\\$1");
}

function truncate(value: string, max: number): string {
	const text = value;
	return text.length > max ? `${text.slice(0, max - 3)}...` : text;
}

export function trackRequester(track: TrackLike | null): string {
	const requester = track?.requester as
		| { id?: string; username?: string }
		| undefined;
	if (requester?.id) return `<@${requester.id}>`;
	if (requester?.username) return sanitize(requester.username);
	return "Unknown";
}

export function trackLabel(track: TrackLike | null): string {
	if (!track) return "Unknown track";
	const title = truncate(
		sanitize(track.info.title || "Unknown title"),
		MAX_TITLE,
	);
	const author = track.info.author
		? ` - ${truncate(sanitize(track.info.author), MAX_AUTHOR)}`
		: "";
	return `**${title}**${author}`;
}

export function trackDuration(track: TrackLike): string {
	if (track.info.isStream) return "Live";
	return formatDuration(track.info.length ?? 0);
}

export function trackIdentity(track: TrackLike | null): string {
	if (!track) return "none";
	const source =
		track.encoded ||
		track.info.uri ||
		`${track.info.title ?? ""}|${track.info.author ?? ""}`;
	let hash = 2166136261;
	for (let i = 0; i < source.length; i++) {
		hash ^= source.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return (hash >>> 0).toString(36);
}

export function trackMeta(track: TrackLike): string {
	return `**${trackDuration(track)}** · Requested by ${trackRequester(track)}`;
}

function trackSection(track: TrackLike, heading: string): ContainerChild {
	const text = TextDisplay(`### ${heading}\n${trackLabel(track)}`);
	const artwork = track.info.artworkUrl;
	if (!artwork || !/^https?:\/\//.test(artwork)) return text;
	return baseSection(
		[text],
		Thumbnail(
			truncate(sanitize(track.info.title || "Track artwork"), MAX_TITLE),
			artwork,
		),
	);
}

export function buildNowPlaying(track: TrackLike): ContainerBuilder {
	return baseContainer(
		[
			trackSection(track, "Now Playing"),
			Separator(),
			TextDisplay(`-# ${trackMeta(track)}`),
		],
		Colors.White,
	);
}

export function buildAddedTrack(track: TrackLike): ContainerBuilder {
	return baseContainer(
		[
			TextDisplay(`Added to queue\n${trackLabel(track)}`),
			Separator(),
			TextDisplay(`-# ${trackMeta(track)}`),
		],
		Colors.White,
	);
}

export function buildPlaylistCard(
	name: string,
	tracks: readonly TrackLike[],
): ContainerBuilder {
	const total = tracks.reduce(
		(sum, track) => sum + Math.max(0, track.info.length ?? 0),
		0,
	);
	const count = `${tracks.length} ${tracks.length === 1 ? "track" : "tracks"}`;
	return baseContainer(
		[
			TextDisplay(
				`Playlist added\n**${truncate(sanitize(name || "Playlist"), MAX_TITLE)}**`,
			),
			Separator(),
			TextDisplay(`-# ${count} · ${formatDuration(total)}`),
		],
		Colors.White,
	);
}

export function buildStatusCard(
	heading: string,
	lines: readonly string[] = [],
	accent: number = Colors.White,
): ContainerBuilder {
	const children: ContainerChild[] = [TextDisplay(`### ${heading}`)];
	if (lines.length > 0) {
		children.push(Separator());
		for (const line of lines) children.push(TextDisplay(line));
	}
	return baseContainer(children, accent);
}

export function buildNotice(
	heading: string,
	message: string,
	accent: number = Colors.White,
): ContainerBuilder {
	return buildStatusCard(heading, [message], accent);
}

export interface QueueContainerOptions {
	current?: TrackLike | null;
	currentMenu?: OverflowMenuBuilder;
	totalTracks: number;
	totalDurationMs: number;
	items: ContainerChild[];
	pagination?: ActionRowBuilder<ButtonBuilder>;
	page: number;
	totalPages: number;
}

export function buildQueueContainer(
	options: QueueContainerOptions,
): ContainerBuilder {
	const {
		current,
		currentMenu,
		totalTracks,
		totalDurationMs,
		items,
		pagination,
		page,
		totalPages,
	} = options;
	const children: ContainerChild[] = [];
	if (!current) children.push(TextDisplay("### Queue"), Separator());

	if (current) {
		const text = TextDisplay(
			`### Now Playing\n${trackLabel(current)}\n-# ${trackMeta(current)}`,
		);
		children.push(
			currentMenu ? baseSection([text], currentMenu) : text,
			Separator(),
		);
	}

	if (items.length > 0) {
		children.push(...items);
	} else {
		children.push(TextDisplay("Queue is empty."));
	}
	if (pagination) {
		children.push(Separator());
		children.push(pagination);
	}
	children.push(
		TextDisplay(
			`-# **${totalTracks}** ${totalTracks === 1 ? "track" : "tracks"} · **${formatDuration(totalDurationMs)}** · Page **${page}**/**${totalPages}**`,
		),
	);

	return baseContainer(children, Colors.White);
}
