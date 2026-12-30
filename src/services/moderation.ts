import { PermissionFlagsBits, type Guild, type GuildMember } from 'discord.js'

// Discord rejects timeouts past 28 days, so leave room for request latency.
export const MUTE_DURATION_MS = 28 * 24 * 60 * 60 * 1000 - 60 * 1000

const MENTION_OR_ID = /^(?:<@!?)?(\d{15,20})>?$/

export function parseMemberId(query: string | undefined): string | null {
  return query?.trim().match(MENTION_OR_ID)?.[1] ?? null
}

export type MuteError = 'noPermission' | 'cannotMuteSelf' | 'cannotMuteHigher'

export async function validateMute(
  guild: Guild,
  moderator: GuildMember,
  target: GuildMember
): Promise<MuteError | null> {
  if (!moderator.permissions.has(PermissionFlagsBits.ModerateMembers)) return 'noPermission'
  if (target.id === moderator.id) return 'cannotMuteSelf'
  if (target.id === guild.ownerId) return 'cannotMuteHigher'

  // The bot member is not cached without the GuildMembers intent.
  const bot = guild.members.me ?? (await guild.members.fetchMe().catch(() => null))
  if (bot) {
    if (
      !bot.permissions.has(PermissionFlagsBits.Administrator) &&
      !bot.permissions.has(PermissionFlagsBits.ModerateMembers)
    )
      return 'noPermission'
    if (target.roles.highest.comparePositionTo(bot.roles.highest) >= 0) return 'cannotMuteHigher'
  }
  if (target.roles.highest.comparePositionTo(moderator.roles.highest) >= 0)
    return 'cannotMuteHigher'

  return null
}

export async function resolveMember(guild: Guild, id: string): Promise<GuildMember | null> {
  const cached = guild.members.cache.get(id)
  if (cached) return cached
  return guild.members.fetch(id).catch(() => null)
}

export async function muteMember(target: GuildMember, reason?: string): Promise<void> {
  await target.timeout(MUTE_DURATION_MS, reason || undefined)
}
