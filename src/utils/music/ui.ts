import {
	type ActionRowBuilder,
	type ButtonBuilder,
	Colors,
	type ContainerBuilder,
	type OverflowMenuBuilder,
} from "discord.js";
import { LoopMode } from "hoshimi";
import {
	ActionRow,
	baseContainer,
	baseSection,
	Collapsible,
	CollapsibleItem,
	type ContainerChild,
	MenuActionItem,
	MenuActionItemStyle,
	OverflowMenu,
	OverflowMenuGroup,
	Separator,
	secondaryButton,
	successButton,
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

function stripEmoji(value: string): string {
	return value
		.replace(
			/\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?)*/gu,
			"",
		)
		.replace(/[\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\uFE0E\uFE0F\u20E3]/gu, "")
		.replace(/\u200D/gu, "");
}

function sanitize(value: string): string {
	return stripEmoji(value)
		.replace(/\s+/g, " ")
		.trim()
		.replace(/@(everyone|here)/gi, "@\u200b$1")
		.replace(/<(@[!&]?)/g, "<\u200b$1")
		.replace(/([\\[\]()<>*_~`|>])/g, "\\$1");
}

function truncate(value: string, max: number): string {
	const text = value;
	return text.length > max ? `${text.slice(0, max - 3)}...` : text;
}

function cleanTitle(value: string | null | undefined): string {
	return truncate(sanitize(value || "") || "Unknown title", MAX_TITLE);
}

function cleanAuthor(value: string | null | undefined): string {
	return value ? truncate(sanitize(value), MAX_AUTHOR) : "";
}

function safeUri(uri: string | null | undefined): string | null {
	return uri && /^https?:\/\/[^\s)]+$/.test(uri) ? uri : null;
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
	const title = cleanTitle(track.info.title);
	const author = cleanAuthor(track.info.author);
	return `**${title}**${author ? ` - ${author}` : ""}`;
}

export function trackLinkedLabel(track: TrackLike | null): string {
	if (!track) return "Unknown track";
	const title = cleanTitle(track.info.title);
	const author = cleanAuthor(track.info.author);
	const text = `${title}${author ? ` - ${author}` : ""}`;
	const uri = safeUri(track.info.uri);
	return uri ? `**[${text}](${uri})**` : `**${text}**`;
}

export function trackDuration(track: TrackLike): string {
	if (track.info.isStream) return "Live";
	return formatDuration(track.info.length ?? 0);
}

function formatDuration(ms: number): string {
	const totalSeconds = Math.floor(ms / 1000);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	const parts: string[] = [];
	if (hours > 0) parts.push(`${hours}h`);
	if (minutes > 0 || hours > 0) parts.push(`${minutes}m`);
	parts.push(`${seconds}s`);

	return parts.join(" ");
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

export interface NowPlayingState {
	accent?: number;
	paused?: boolean;
	loop?: LoopMode;
}

export function buildNowPlaying(
	track: TrackLike,
	state: NowPlayingState = {},
): ContainerBuilder {
	const { accent = Colors.White, paused = false, loop = LoopMode.Off } = state;
	const title = cleanTitle(track.info.title);
	const author = cleanAuthor(track.info.author);
	const uri = safeUri(track.info.uri);
	const label = uri ? `[${title}](${uri})` : title;
	const heading = author ? `### ${label}\n-# **${author}**` : `### ${label}`;
	const text = TextDisplay(`${heading}\n\n-# ${trackMeta(track)}`);
	const artwork = track.info.artworkUrl;
	const section =
		artwork && /^https?:\/\//.test(artwork)
			? baseSection([text], Thumbnail("Track artwork", artwork))
			: text;
	const menu = OverflowMenu([
		OverflowMenuGroup([
			MenuActionItem("Loop Off", {
				customId: "music:loop:off",
				disabled: loop === LoopMode.Off,
			}),
			MenuActionItem("Loop Track", {
				customId: "music:loop:track",
				disabled: loop === LoopMode.Track,
			}),
			MenuActionItem("Loop Queue", {
				customId: "music:loop:queue",
				disabled: loop === LoopMode.Queue,
			}),
		]),
		OverflowMenuGroup([
			MenuActionItem("Shuffle", {
				customId: "music:shuffle",
			}),
			MenuActionItem("Clear Queue", {
				customId: "music:clear",
				style: MenuActionItemStyle.Danger,
			}),
		]),
	]);
	const controls = ActionRow<ButtonBuilder | OverflowMenuBuilder>([
		paused
			? successButton("Play", "music:toggle")
			: secondaryButton("Pause", "music:toggle"),
		secondaryButton("Skip", "music:skip"),
		secondaryButton("Stop", "music:stop"),
		menu,
	]);
	return baseContainer([section, controls], accent);
}

function ordinal(n: number): string {
	const mod100 = n % 100;
	if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
	const suffix = ["th", "st", "nd", "rd"][n % 10] ?? "th";
	return `${n}${suffix}`;
}

export function buildSearchingTrack(): ContainerBuilder {
	return baseContainer(
		[TextDisplay("**Searching for requested track...**")],
		Colors.White,
	);
}

export function buildSearchingPlaylist(): ContainerBuilder {
	return baseContainer(
		[TextDisplay("**Searching for requested playlist...**")],
		Colors.White,
	);
}

export function buildAddedTrack(
	track: TrackLike,
	position: number,
): ContainerBuilder {
	const title = cleanTitle(track.info.title);
	const author = cleanAuthor(track.info.author);
	const uri = safeUri(track.info.uri);
	const text = `${title}${author ? ` - ${author}` : ""}`;
	const label = uri ? `[${text}](${uri})` : text;

	return baseContainer(
		[
			TextDisplay(
				`**${label}** has been enqueued as **${ordinal(position)}**.`,
			),
		],
		Colors.White,
	);
}

export function buildPlaylistCard(
	tracks: readonly TrackLike[],
): ContainerBuilder {
	const count = tracks.length;
	const line =
		count === 1
			? `**${count} track has been added to queue**.`
			: `**${count} tracks have been added to queue**.`;
	return baseContainer([TextDisplay(line)], Colors.White);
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
	_heading: string,
	message: string,
	accent: number = Colors.White,
): ContainerBuilder {
	return baseContainer([TextDisplay(message)], accent);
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
	if (!current && items.length === 0) {
		return baseContainer([TextDisplay("Queue is empty.")], Colors.White);
	}

	const children: ContainerChild[] = [];
	if (!current) children.push(TextDisplay("### Queue"), Separator());

	if (current) {
		const title = cleanTitle(current.info.title);
		const author = current.info.author
			? truncate(sanitize(current.info.author), MAX_AUTHOR)
			: "";
		const meta = TextDisplay(
			`> **Duration:** \`${trackDuration(current)}\`\n> **Requestor:** ${trackRequester(current)}`,
		);
		const body = currentMenu ? baseSection([meta], currentMenu) : meta;
		children.push(
			Collapsible([
				CollapsibleItem(title, [body], {
					description: author || undefined,
					expanded: true,
				}),
			]),
		);
	}

	if (items.length > 0) {
		children.push(...items);
	} else if (!current) {
		children.push(TextDisplay("Queue is empty."));
	}
	if (pagination) {
		children.push(Separator());
		children.push(pagination);
	}
	if (totalTracks > 0) {
		children.push(
			TextDisplay(
				`-# **${totalTracks}** ${totalTracks === 1 ? "track" : "tracks"} · **${formatDuration(totalDurationMs)}** · Page **${page}**/**${totalPages}**`,
			),
		);
	}

	return baseContainer(children, Colors.White);
}
