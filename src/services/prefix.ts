import { prefix as defaultPrefix } from "@/config/env";
import { getGuildConfig, setGuildPrefix } from "@/services/guild";

/** Reads the saved prefix of a server. Falls back to the env prefix on any error. */
export async function resolvePrefix(guildId?: string | null): Promise<string> {
	if (!guildId) return defaultPrefix;

	try {
		const config = await getGuildConfig(guildId);
		return config.prefix || defaultPrefix;
	} catch {
		return defaultPrefix;
	}
}

/** Saves a new prefix for a server. */
export async function changePrefix(
	prefix: string,
	guildId: string,
): Promise<void> {
	await setGuildPrefix(prefix, guildId);
}
