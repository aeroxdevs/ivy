import type { Client, Guild, GuildMember, User } from 'discord.js'
import LastMessage from '@/models/LastMessage'

export interface UserInfoTarget {
  user: User
  member: GuildMember | null
  lastMessageUrl: string | null
}

const MENTION_OR_ID = /^(?:<@!?)?(\d{15,20})>?$/

function normalize(value: string): string {
  return value.toLowerCase().replace(/^@/, '')
}

function matches(member: GuildMember, name: string): boolean {
  return (
    member.user.username.toLowerCase() === name ||
    member.displayName.toLowerCase() === name ||
    member.user.globalName?.toLowerCase() === name
  )
}

async function fetchMember(guild: Guild, userId: string): Promise<GuildMember | null> {
  const cached = guild.members.cache.get(userId)
  if (cached) return cached

  return guild.members.fetch(userId).catch(() => null)
}

async function fetchUser(client: Client, userId: string, fallback?: User): Promise<User | null> {
  const user = await client.users.fetch(userId, { force: true }).catch(() => null)
  return user ?? fallback ?? null
}

export async function getLastMessageUrl(guildId: string, userId: string): Promise<string | null> {
  const last = await LastMessage.findOne({ guildId, userId })
    .lean()
    .catch(() => null)
  if (!last) return null

  return `https://discord.com/channels/${guildId}/${last.channelId}/${last.messageId}`
}

export async function resolveUser(
  client: Client,
  guild: Guild,
  query: string | User
): Promise<{ user: User; member: GuildMember | null } | null> {
  if (typeof query !== 'string') {
    const user = await fetchUser(client, query.id, query)
    if (!user) return null
    return { user, member: await fetchMember(guild, user.id) }
  }

  const text = query.trim()
  if (!text) return null

  const id = text.match(MENTION_OR_ID)?.[1]
  if (id) {
    const user = await fetchUser(client, id)
    if (!user) return null
    return { user, member: await fetchMember(guild, user.id) }
  }

  const name = normalize(text)
  // shortcut: Discord has no global username search; usernames resolve from this server or cached users only
  const results = await guild.members.search({ query: text, limit: 25 }).catch(() => null)
  const member =
    results?.find((candidate) => matches(candidate, name)) ??
    results?.first() ??
    guild.members.cache.find((candidate) => matches(candidate, name)) ??
    null

  if (member) {
    const user = await fetchUser(client, member.user.id, member.user)
    return { user: user ?? member.user, member }
  }

  const cached = client.users.cache.find(
    (candidate) =>
      candidate.username.toLowerCase() === name || candidate.globalName?.toLowerCase() === name
  )
  if (!cached) return null

  const user = (await fetchUser(client, cached.id, cached)) ?? cached
  return { user, member: await fetchMember(guild, user.id) }
}
