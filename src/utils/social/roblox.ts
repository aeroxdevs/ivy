export interface RobloxUser {
	id: number;
	name: string;
	displayName: string;
	description: string;
	created: string;
	isBanned: boolean;
	hasVerifiedBadge: boolean;
	avatarUrl: string | null;
	friendsCount: number | null;
	followersCount: number | null;
	followingsCount: number | null;
	groupsCount: number | null;
}

const REQUEST_TIMEOUT_MS = 10_000;

async function fetchJson<T>(
	url: string,
	init?: RequestInit,
): Promise<T | null> {
	try {
		const response = await fetch(url, {
			...init,
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});
		if (!response.ok) return null;
		return (await response.json()) as T;
	} catch {
		return null;
	}
}

interface ProfileResponse {
	id: number;
	name: string;
	displayName: string;
	description?: string;
	created: string;
	isBanned: boolean;
	hasVerifiedBadge: boolean;
}

interface CountResponse {
	count: number;
}

interface AboutResponse {
	components?: { About?: { description?: string } };
}

/** Looks up a Roblox user by exact username. Returns null when the user is not found. */
export async function lookupRobloxUser(
	username: string,
): Promise<RobloxUser | null> {
	const trimmed = username.trim();
	if (!trimmed) return null;

	const found = await fetchJson<{ data: { id: number }[] }>(
		"https://users.roblox.com/v1/usernames/users",
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ usernames: [trimmed], excludeBannedUsers: false }),
		},
	);
	const id = found?.data[0]?.id;
	if (!id) return null;

	const [profile, friends, followers, followings, avatar, groups, about] =
		await Promise.all([
			fetchJson<ProfileResponse>(`https://users.roblox.com/v1/users/${id}`),
			fetchJson<CountResponse>(
				`https://friends.roblox.com/v1/users/${id}/friends/count`,
			),
			fetchJson<CountResponse>(
				`https://friends.roblox.com/v1/users/${id}/followers/count`,
			),
			fetchJson<CountResponse>(
				`https://friends.roblox.com/v1/users/${id}/followings/count`,
			),
			fetchJson<{ data: { imageUrl: string | null }[] }>(
				`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${id}&size=420x420&format=Png&isCircular=false`,
			),
			fetchJson<{ data: unknown[] }>(
				`https://groups.roblox.com/v2/users/${id}/groups/roles`,
			),
			fetchJson<AboutResponse>(
				"https://apis.roblox.com/profile-platform-api/v1/profiles/get",
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
						Origin: "https://www.roblox.com",
						Referer: "https://www.roblox.com/",
					},
					body: JSON.stringify({
						profileId: String(id),
						profileType: "User",
						components: [{ component: "About" }],
					}),
				},
			),
		]);

	if (!profile) return null;

	return {
		id: profile.id,
		name: profile.name,
		displayName: profile.displayName,
		description:
			about?.components?.About?.description || profile.description || "",
		created: profile.created,
		isBanned: profile.isBanned,
		hasVerifiedBadge: profile.hasVerifiedBadge,
		avatarUrl: avatar?.data[0]?.imageUrl ?? null,
		friendsCount: friends?.count ?? null,
		followersCount: followers?.count ?? null,
		followingsCount: followings?.count ?? null,
		groupsCount: groups?.data.length ?? null,
	};
}
