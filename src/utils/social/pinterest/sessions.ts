import { randomBytes } from "node:crypto";
import type { PinterestPin, PinterestSearchSession } from "./types";

const SESSION_TTL_MS = 15 * 60 * 1000;
const MAX_SEARCH_SESSIONS = 500;
// Shared across separate tsup bundles so command and interaction handlers see the same sessions.
const sessionStore = globalThis as typeof globalThis & {
	__ivyPinterestSessions?: Map<string, PinterestSearchSession>;
};
sessionStore.__ivyPinterestSessions ??= new Map();
const searchSessions = sessionStore.__ivyPinterestSessions;

function pruneSessions(): void {
	const now = Date.now();
	for (const [id, session] of searchSessions) {
		if (now - session.createdAt > SESSION_TTL_MS) searchSessions.delete(id);
	}
}

export function createPinterestSession(
	userId: string,
	query: string,
	pins: PinterestPin[],
): PinterestSearchSession {
	pruneSessions();
	const session: PinterestSearchSession = {
		id: randomBytes(8).toString("hex"),
		userId,
		query,
		pins,
		page: 0,
		createdAt: Date.now(),
	};
	searchSessions.set(session.id, session);
	while (searchSessions.size > MAX_SEARCH_SESSIONS) {
		const oldest = searchSessions.keys().next().value;
		if (oldest === undefined) break;
		searchSessions.delete(oldest);
	}
	return session;
}

export function getPinterestSession(id: string): PinterestSearchSession | null {
	const session = searchSessions.get(id);
	if (!session) return null;
	if (Date.now() - session.createdAt > SESSION_TTL_MS) {
		searchSessions.delete(id);
		return null;
	}
	return session;
}
