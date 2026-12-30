import {
  ContainerBuilder,
  EmbedBuilder,
  MessageFlags,
  PermissionFlagsBits,
  TextDisplayBuilder,
  escapeMarkdown,
  type ChatInputCommandInteraction,
  type Client,
  type Guild,
  type GuildMember,
  type Message,
  type User
} from 'discord.js'
import { translate, type Locale, type TranslationKey } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { UTILITY_COLOR } from '@/utils/utility'

export type ModerationAction = 'ban' | 'unban' | 'kick' | 'softban' | 'mute' | 'unmute'

interface ModerationTarget {
  user: User
  member: GuildMember | null
}

type ModerationResult = { ok: true; user: User } | { ok: false; key: TranslationKey }

const SUCCESS_KEYS: Record<ModerationAction, TranslationKey> = {
  ban: 'moderation.banned',
  unban: 'moderation.unbanned',
  kick: 'moderation.kicked',
  softban: 'moderation.softbanned',
  mute: 'moderation.muted',
  unmute: 'moderation.unmuted'
}

const PERMISSION_FLAGS: Record<ModerationAction, bigint> = {
  ban: PermissionFlagsBits.BanMembers,
  unban: PermissionFlagsBits.BanMembers,
  kick: PermissionFlagsBits.KickMembers,
  softban: PermissionFlagsBits.BanMembers,
  mute: PermissionFlagsBits.ModerateMembers,
  unmute: PermissionFlagsBits.ModerateMembers
}

const MENTION_OR_ID = /^(?:<@!?)?(\d{15,20})>?$/
const MAX_TIMEOUT = 28 * 24 * 60 * 60 * 1000
const TIMEOUT_UNITS: Record<string, number> = {
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000
}

function errorEmbed(locale: Locale, key: TranslationKey): EmbedBuilder {
  return new EmbedBuilder().setColor('Red').setDescription(translate(locale, key))
}

export function parseTimeout(input: string): number | null {
  const text = input.trim().toLowerCase()
  if (!text) return null

  if (/^\d+$/.test(text)) {
    const seconds = Number(text) * 1000
    return seconds > 0 && seconds <= MAX_TIMEOUT ? seconds : null
  }

  const matches = [...text.matchAll(/(\d+)([smhd])/g)]
  if (matches.length === 0 || matches.map((match) => match[0]).join('') !== text) return null

  const total = matches.reduce((sum, match) => sum + Number(match[1]) * TIMEOUT_UNITS[match[2]], 0)
  return total > 0 && total <= MAX_TIMEOUT ? total : null
}

interface ModerationMessageOptions {
  time?: string
  reason?: string
}

function buildModerationContainer(
  action: ModerationAction,
  user: User,
  locale: Locale,
  options: ModerationMessageOptions = {}
): ContainerBuilder {
  const lines = [
    translate(locale, SUCCESS_KEYS[action], {
      user: escapeMarkdown(user.username),
      id: user.id,
      time: options.time ?? ''
    })
  ]

  if (options.reason) {
    lines.push(translate(locale, 'moderation.reasonLine', { reason: options.reason }))
  }

  return new ContainerBuilder()
    .setAccentColor(UTILITY_COLOR)
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(lines.join('\n')))
}

async function fetchMember(guild: Guild, userId: string): Promise<GuildMember | null> {
  return guild.members.fetch(userId).catch(() => null)
}

async function resolveTarget(
  client: Client,
  guild: Guild,
  query: string | User
): Promise<ModerationTarget | null> {
  if (typeof query !== 'string') {
    return { user: query, member: await fetchMember(guild, query.id) }
  }

  const id = query.trim().match(MENTION_OR_ID)?.[1]
  if (!id) return null

  const user = await client.users.fetch(id).catch(() => null)
  if (!user) return null

  return { user, member: await fetchMember(guild, id) }
}

async function performModeration(
  guild: Guild,
  actor: GuildMember | null,
  action: ModerationAction,
  target: ModerationTarget,
  timeoutInput?: string,
  reason?: string
): Promise<ModerationResult> {
  if (!actor) return { ok: false, key: 'moderation.permission' }

  const cleanReason = reason?.trim() || undefined

  const flag = PERMISSION_FLAGS[action]
  if (!actor.permissions.has(flag)) return { ok: false, key: 'moderation.permission' }

  const me = guild.members.me ?? (await guild.members.fetchMe().catch(() => null))
  if (!me || !me.permissions.has(flag)) return { ok: false, key: 'moderation.botPermission' }

  const { user, member } = target

  if (action === 'unban') {
    const banned = await guild.bans.fetch(user.id).catch(() => null)
    if (!banned) return { ok: false, key: 'moderation.notBanned' }

    const removed = await guild.bans
      .remove(user.id)
      .then(() => true)
      .catch(() => false)
    return removed ? { ok: true, user } : { ok: false, key: 'moderation.failed' }
  }

  if (!member) return { ok: false, key: 'moderation.memberNotFound' }

  if (member.id === guild.ownerId) return { ok: false, key: 'moderation.owner' }
  if (member.id === actor.id) return { ok: false, key: 'moderation.self' }
  if (member.id === me.id || member.roles.highest.position >= me.roles.highest.position) {
    return { ok: false, key: 'moderation.hierarchy' }
  }
  if (actor.id !== guild.ownerId && member.roles.highest.position >= actor.roles.highest.position) {
    return { ok: false, key: 'moderation.hierarchy' }
  }

  if (action === 'mute') {
    const duration = timeoutInput ? parseTimeout(timeoutInput) : null
    if (!duration) return { ok: false, key: 'moderation.invalidTime' }

    const auditReason = `Muted by ${actor.user.username} (${actor.id}) for ${timeoutInput?.trim() ?? ''} | Reason: ${cleanReason ?? 'None'}`
    const muted = await member
      .timeout(duration, auditReason)
      .then(() => true)
      .catch(() => false)
    return muted ? { ok: true, user } : { ok: false, key: 'moderation.failed' }
  }

  if (action === 'unmute') {
    const unmuted = await member
      .timeout(null)
      .then(() => true)
      .catch(() => false)
    return unmuted ? { ok: true, user } : { ok: false, key: 'moderation.failed' }
  }

  if (action === 'kick') {
    const kicked = await member
      .kick()
      .then(() => true)
      .catch(() => false)
    return kicked ? { ok: true, user } : { ok: false, key: 'moderation.failed' }
  }

  if (action === 'softban') {
    // Discord deletes messages from the last 7 days for a ban.
    const softbanned = await guild.members
      .ban(user.id, { deleteMessageSeconds: 604800 })
      .then(() => true)
      .catch(() => false)
    if (!softbanned) return { ok: false, key: 'moderation.failed' }

    const removed = await guild.bans
      .remove(user.id)
      .then(() => true)
      .catch(() => false)
    return removed ? { ok: true, user } : { ok: false, key: 'moderation.failed' }
  }

  const auditReason = `Banned by ${actor.user.username} (${actor.id}) | Reason: ${cleanReason ?? 'None'}`
  const banned = await guild.members
    .ban(user.id, { reason: auditReason })
    .then(() => true)
    .catch(() => false)
  return banned ? { ok: true, user } : { ok: false, key: 'moderation.failed' }
}

export async function runModerationPrefix(
  action: ModerationAction,
  message: Message,
  args: string[]
): Promise<void> {
  if (!message.guild) return

  const locale = await resolveLocale(message.guildId)
  const target = await resolveTarget(message.client, message.guild, args[0] ?? '')

  if (!target) {
    await message.reply({ embeds: [errorEmbed(locale, 'moderation.userNotFound')] })
    return
  }

  const timeoutInput = action === 'mute' ? args[1]?.trim() : undefined
  const reason =
    action === 'ban'
      ? args.slice(1).join(' ').trim()
      : action === 'mute'
        ? args.slice(2).join(' ').trim()
        : ''

  const result = await performModeration(
    message.guild,
    message.member,
    action,
    target,
    timeoutInput,
    reason
  )

  if (!result.ok) {
    await message.reply({ embeds: [errorEmbed(locale, result.key)] })
    return
  }

  await message.reply({
    components: [
      buildModerationContainer(action, result.user, locale, { time: timeoutInput, reason })
    ],
    flags: MessageFlags.IsComponentsV2
  })
}

export async function runModerationSlash(
  action: ModerationAction,
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const locale = await resolveLocale(interaction.guildId)

  if (!interaction.guild) {
    await interaction.reply({ embeds: [errorEmbed(locale, 'error.guildOnly')] })
    return
  }

  const query =
    action === 'unban'
      ? interaction.options.getString('user', true)
      : interaction.options.getUser('user', true)
  const target = await resolveTarget(interaction.client, interaction.guild, query)

  if (!target) {
    await interaction.reply({ embeds: [errorEmbed(locale, 'moderation.userNotFound')] })
    return
  }

  const timeoutInput =
    action === 'mute' ? interaction.options.getString('time', true).trim() : undefined
  const reason =
    action === 'ban' || action === 'mute'
      ? (interaction.options.getString('reason') ?? '').trim()
      : ''

  const actor = await fetchMember(interaction.guild, interaction.user.id)
  const result = await performModeration(
    interaction.guild,
    actor,
    action,
    target,
    timeoutInput,
    reason
  )

  if (!result.ok) {
    await interaction.reply({ embeds: [errorEmbed(locale, result.key)] })
    return
  }

  await interaction.reply({
    components: [
      buildModerationContainer(action, result.user, locale, { time: timeoutInput, reason })
    ],
    flags: MessageFlags.IsComponentsV2
  })
}
