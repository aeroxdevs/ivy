export interface InstagramProfile {
	username: string;
	fullName: string;
	biography: string;
	avatarUrl: string | null;
	postsCount: number;
	followersCount: number;
	followingCount: number;
	isPrivate: boolean;
	isVerified: boolean;
	joinedAt: string | null;
}

const REQUEST_TIMEOUT_MS = 10_000;
const SOCIALTAP_URL = "https://socialtap.dev/v1/instagram/profile";
const USERNAME_PATTERN = /^[a-zA-Z0-9._]{1,30}$/;
const RESERVED_PATHS = new Set([
	"p",
	"reel",
	"reels",
	"explore",
	"stories",
	"accounts",
	"tv",
	"direct",
	"about",
	"developer",
	"legal",
	"privacy",
	"terms",
]);

/** Accepts a username, @username, or profile link and returns the username. */
export function parseInstagramUsername(input: string): string | null {
	let value = input.trim();
	if (!value) return null;
	if (value.startsWith("@")) value = value.slice(1);

	const urlMatch = value.match(
		/^(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com\/([^/?#]+)/i,
	);
	if (urlMatch) value = decodeURIComponent(urlMatch[1]);
	value = value.split(/[/?#]/)[0];

	if (RESERVED_PATHS.has(value.toLowerCase())) return null;
	if (!USERNAME_PATTERN.test(value)) return null;
	return value;
}

interface SocialTapProfile {
	username?: string | null;
	display_name?: string | null;
	bio?: string | null;
	avatar_url?: string | null;
	is_verified?: boolean | null;
	is_private?: boolean | null;
	created_at?: string | null;
	metrics?: {
		follower_count?: number | null;
		following_count?: number | null;
		post_count?: number | null;
	} | null;
}

interface SocialTapResponse {
	data?: SocialTapProfile | null;
}

/** Looks up an Instagram profile by username or profile link. */
export async function lookupInstagramProfile(
	input: string,
): Promise<InstagramProfile | null> {
	const username = parseInstagramUsername(input);
	if (!username) return null;

	const headers: Record<string, string> = {
		Accept: "application/json",
		"User-Agent": "IvyDiscordBot/1.1",
	};
	const apiKey = process.env.SOCIALTAP_API_KEY?.trim();
	if (apiKey) headers["x-api-key"] = apiKey;

	try {
		const url = `${SOCIALTAP_URL}?handle=${encodeURIComponent(username)}`;
		const response = await fetch(url, {
			headers,
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});
		if (!response.ok) return null;

		const json = (await response.json()) as SocialTapResponse;
		const data = json.data;
		if (!data) return null;

		return {
			username: data.username || username,
			fullName: data.display_name?.trim() ?? "",
			biography: data.bio?.trim() ?? "",
			avatarUrl: data.avatar_url ?? null,
			postsCount: data.metrics?.post_count ?? 0,
			followersCount: data.metrics?.follower_count ?? 0,
			followingCount: data.metrics?.following_count ?? 0,
			isPrivate: Boolean(data.is_private),
			isVerified: Boolean(data.is_verified),
			joinedAt: data.created_at ?? null,
		};
	} catch {
		return null;
	}
}
