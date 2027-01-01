import logger from "@/utils/core/logger";

const TOKEN_URL = "http://140.245.249.138:8082/api/token";
const QUERY_URL = "https://api-partner.spotify.com/pathfinder/v2/query";
// Shortcut: persisted query hash, rotates on Spotify web deploys; refresh from the web player bundle if search returns 412.
const SEARCH_TRACKS_HASH =
	"b02683192a98dde7966b5e6655a79eeb62713eab703eda9902c932818dd52751";
const REQUEST_TIMEOUT_MS = 6000;
const TOKEN_REFRESH_MARGIN_MS = 60_000;
const MAX_CACHE_SIZE = 200;

interface TokenState {
	accessToken: string;
	clientToken: string;
	expiresAt: number;
}

export interface SpotifyTrack {
	title: string;
	artist: string;
	url: string;
	artworkUrl: string | null;
}

interface SpotifySearchTrack {
	name?: string;
	id?: string;
	uri?: string;
	artists?: { items?: { profile?: { name?: string } }[] };
	albumOfTrack?: {
		coverArt?: {
			sources?: { url?: string; width?: number; height?: number }[];
		};
	};
}

interface TrackInfoLike {
	info: {
		title?: string | null;
		author?: string | null;
		uri?: string | null;
		artworkUrl?: string | null;
	};
}

let tokenState: TokenState | null = null;
const searchCache = new Map<string, SpotifyTrack | null>();

async function getToken(forceRefresh = false): Promise<TokenState | null> {
	if (!forceRefresh && tokenState && Date.now() < tokenState.expiresAt) {
		return tokenState;
	}

	const response = await fetch(TOKEN_URL, {
		signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
	});
	if (!response.ok) return null;

	const data = (await response.json()) as {
		access?: {
			accessToken?: string;
			accessTokenExpirationTimestampMs?: number;
		};
		client?: string;
	};
	const accessToken = data.access?.accessToken;
	const clientToken = data.client;
	if (!accessToken || !clientToken) return null;

	tokenState = {
		accessToken,
		clientToken,
		expiresAt:
			Math.min(
				data.access?.accessTokenExpirationTimestampMs ??
					Number.POSITIVE_INFINITY,
				Date.now() + 5 * 60_000,
			) - TOKEN_REFRESH_MARGIN_MS,
	};
	return tokenState;
}

async function searchSpotify(query: string): Promise<SpotifySearchTrack[]> {
	let token = await getToken();
	if (!token) return [];

	for (let attempt = 0; attempt < 2; attempt++) {
		const response = await fetch(QUERY_URL, {
			method: "POST",
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
			headers: {
				authorization: `Bearer ${token.accessToken}`,
				"client-token": token.clientToken,
				"app-platform": "WebPlayer",
				"content-type": "application/json;charset=UTF-8",
				accept: "application/json",
				origin: "https://open.spotify.com",
				referer: "https://open.spotify.com/",
			},
			body: JSON.stringify({
				operationName: "searchTracks",
				variables: {
					searchTerm: query,
					offset: 0,
					limit: 5,
					numberOfTopResults: 5,
					includeAudiobooks: false,
					includeArtistHasConcertsField: false,
					includePreReleases: true,
					includeAlbumPreReleases: false,
					includeAuthors: false,
					includeEpisodeContentRatingsV2: false,
				},
				extensions: {
					persistedQuery: { version: 1, sha256Hash: SEARCH_TRACKS_HASH },
				},
			}),
		});

		if ((response.status === 401 || response.status === 403) && attempt === 0) {
			token = await getToken(true);
			if (!token) return [];
			continue;
		}
		if (!response.ok) {
			logger.warn("Spotify search failed", {
				status: response.status,
				reason: response.statusText,
			});
			return [];
		}

		const data = (await response.json()) as {
			data?: {
				searchV2?: {
					tracksV2?: { items?: { item?: { data?: SpotifySearchTrack } }[] };
				};
			};
		};
		return (
			data.data?.searchV2?.tracksV2?.items
				?.map((entry) => entry.item?.data)
				.filter((track): track is SpotifySearchTrack => Boolean(track)) ?? []
		);
	}

	return [];
}

function normalize(value: string): string {
	return value
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/&/g, " and ")
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
}

function cleanTitle(value: string): string {
	return normalize(
		value
			.replace(/[([【].*?[)\]】]/g, " ")
			.replace(
				/\b(official|video|audio|lyrics?|visuali[sz]er|hd|4k|mv|music)\b/gi,
				" ",
			),
	);
}

function cleanAuthor(value: string): string {
	return normalize(
		value.replace(/\s*-\s*topic\s*$/i, "").replace(/\bvevo\b/gi, ""),
	);
}

function pickMatch(
	tracks: SpotifySearchTrack[],
	title: string,
	author: string,
): SpotifySearchTrack | null {
	const wantedTitle = cleanTitle(title);
	const haystack = `${normalize(title)} ${cleanAuthor(author)}`;
	const compactHaystack = haystack.replace(/\s+/g, "");
	if (!wantedTitle) return null;

	let best: SpotifySearchTrack | null = null;
	let bestScore = 0;

	for (const track of tracks) {
		const name = track.name;
		if (!name) continue;
		const candTitle = normalize(name);
		const exact = candTitle === wantedTitle;
		const contains =
			!exact &&
			(candTitle.includes(wantedTitle) || wantedTitle.includes(candTitle));
		if (!exact && !contains) continue;

		const artists = (track.artists?.items ?? [])
			.map((artist) => artist.profile?.name)
			.filter((name): name is string => Boolean(name));
		const artistMatch = artists.some((artist) => {
			const normalized = cleanAuthor(artist);
			if (normalized.length < 2) return false;
			if (haystack.includes(normalized)) return true;
			// Handles glued names like "@ConanGray" or "ConanGrayVEVO".
			return compactHaystack.includes(normalized.replace(/\s+/g, ""));
		});

		const score = (exact ? 2 : 0) + (artistMatch ? 2 : 0);
		if (exact && !artistMatch && score <= bestScore) continue;
		if (contains && !artistMatch) continue;
		if (score > bestScore) {
			best = track;
			bestScore = score;
		}
	}

	return bestScore >= 2 ? best : null;
}

export async function searchSpotifyTrack(
	title: string,
	author: string,
): Promise<SpotifyTrack | null> {
	const key = `${normalize(title)}|${cleanAuthor(author)}`;
	if (searchCache.has(key)) return searchCache.get(key) ?? null;

	try {
		const candidates = await searchSpotify(`${title} ${author}`.trim());
		const match = pickMatch(candidates, title, author);
		let result: SpotifyTrack | null = null;

		if (match?.name && match.id) {
			const artists = (match.artists?.items ?? [])
				.map((artist) => artist.profile?.name)
				.filter((name): name is string => Boolean(name));
			const sources = match.albumOfTrack?.coverArt?.sources ?? [];
			const artwork =
				[...sources].sort((a, b) => (b.width ?? 0) - (a.width ?? 0))[0]?.url ??
				null;
			result = {
				title: match.name,
				artist: artists.join(", "),
				url: `https://open.spotify.com/track/${match.id}`,
				artworkUrl: artwork,
			};
		}

		if (searchCache.size >= MAX_CACHE_SIZE) searchCache.clear();
		searchCache.set(key, result);
		return result;
	} catch (error) {
		logger.warn("Spotify metadata lookup failed", {
			reason: error instanceof Error ? error.message : "Unknown error",
		});
		return null;
	}
}

/** Replaces a track's display metadata with Spotify data. Keeps the Lavalink audio. */
export async function enrichTrackMetadata(track: TrackInfoLike): Promise<void> {
	const title = track.info.title;
	if (!title) return;
	if (
		track.info.uri &&
		/(?:open\.spotify\.com\/track\/|^spotify:track:)/.test(track.info.uri)
	) {
		return;
	}

	const spotify = await searchSpotifyTrack(title, track.info.author ?? "");
	if (!spotify) return;

	track.info.title = spotify.title;
	if (spotify.artist) track.info.author = spotify.artist;
	track.info.uri = spotify.url;
	if (spotify.artworkUrl) track.info.artworkUrl = spotify.artworkUrl;
}
