import {
  ContainerBuilder,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  MessageFlags,
  TextDisplayBuilder,
  escapeMarkdown,
  type ChatInputCommandInteraction,
  type Message
} from 'discord.js'
import { LOCALES, translate, type Locale } from '@/i18n'
import { roleplaySentence } from '@/i18n/roleplay'
import { resolveLocale } from '@/services/locale'

export const ROLEPLAY_COLOR = 0x3b3b3b
export const GIFCDN_BASE_URL = 'https://raw.githubusercontent.com/shinoholic/gifcdn/main'

const GIFCDN_INDEX_URL = `${GIFCDN_BASE_URL}/index.json`
const GIF_INDEX_TTL_MS = 10 * 60 * 1000

const USER_ID_PATTERN = /^\d{17,20}$/
const MENTION_PATTERN = /^<@!?(\d{17,20})>$/

export const ROLEPLAY_CATEGORIES = [
  'airkiss',
  'angrystare',
  'bite',
  'bleh',
  'blush',
  'brofist',
  'celebrate',
  'cheers',
  'clap',
  'confused',
  'cool',
  'cry',
  'cuddle',
  'dance',
  'drool',
  'evillaugh',
  'facepalm',
  'handhold',
  'happy',
  'headbang',
  'hug',
  'huh',
  'kiss',
  'laugh',
  'lick',
  'love',
  'mad',
  'nervous',
  'no',
  'nom',
  'nosebleed',
  'nuzzle',
  'nyah',
  'pat',
  'peek',
  'pinch',
  'poke',
  'pout',
  'punch',
  'roll',
  'run',
  'sad',
  'scared',
  'shout',
  'shrug',
  'shy',
  'sigh',
  'sing',
  'sip',
  'slap',
  'sleep',
  'slowclap',
  'smack',
  'smile',
  'smug',
  'sneeze',
  'sorry',
  'stare',
  'stop',
  'surprised',
  'sweat',
  'thumbsup',
  'tickle',
  'tired',
  'wave',
  'wink',
  'woah',
  'yawn',
  'yay',
  'yes'
] as const

export type RoleplayCategory = (typeof ROLEPLAY_CATEGORIES)[number]

export const SLASH_ROLEPLAY_CATEGORIES: RoleplayCategory[] = [
  'hug',
  'kiss',
  'pat',
  'cuddle',
  'slap',
  'poke',
  'punch',
  'bite',
  'lick',
  'nom',
  'wave',
  'wink',
  'smile',
  'blush',
  'cry',
  'laugh',
  'dance',
  'clap',
  'happy',
  'sad',
  'mad',
  'shy',
  'love',
  'nuzzle',
  'thumbsup'
]

interface GifIndexCache {
  categories: Record<string, number>
  expiresAt: number
}

const globalCache = globalThis as typeof globalThis & {
  __ivyGifIndexCache?: GifIndexCache
  __ivyLastRoleplayGif?: Record<string, number>
}

async function getGifIndex(): Promise<Record<string, number>> {
  const cached = globalCache.__ivyGifIndexCache
  if (cached && cached.expiresAt > Date.now()) return cached.categories

  const response = await fetch(GIFCDN_INDEX_URL)
  if (!response.ok) throw new Error(`Failed to load gifcdn index (${response.status})`)

  const data = (await response.json()) as { categories?: Record<string, number> }
  const categories = data.categories ?? {}

  globalCache.__ivyGifIndexCache = {
    categories,
    expiresAt: Date.now() + GIF_INDEX_TTL_MS
  }

  return categories
}

export async function pickRoleplayGif(category: RoleplayCategory): Promise<string> {
  const index = await getGifIndex()
  const count = index[category] ?? 0
  if (count < 1) throw new Error(`No GIFs found for category "${category}"`)

  const last = globalCache.__ivyLastRoleplayGif?.[category]
  let number = Math.floor(Math.random() * count) + 1
  if (count > 1 && number === last) number = (number % count) + 1

  globalCache.__ivyLastRoleplayGif ??= {}
  globalCache.__ivyLastRoleplayGif[category] = number

  return `${GIFCDN_BASE_URL}/${category}/${number}.gif`
}

interface Nameable {
  displayName?: string | null
  globalName?: string | null
  username?: string | null
}

function getDisplayName(entity: Nameable | null | undefined): string | null {
  if (!entity) return null
  const name = entity.displayName ?? entity.globalName ?? entity.username
  return name ? escapeMarkdown(name) : null
}

export function buildRoleplayContainer(gifUrl: string, text?: string): ContainerBuilder {
  const container = new ContainerBuilder().setAccentColor(ROLEPLAY_COLOR)

  if (text) {
    container.addTextDisplayComponents(new TextDisplayBuilder().setContent(text))
  }

  return container.addMediaGalleryComponents(
    new MediaGalleryBuilder().addItems(new MediaGalleryItemBuilder().setURL(gifUrl))
  )
}

export async function buildRoleplayPayloadContainer(
  category: RoleplayCategory,
  locale: Locale,
  sourceName: string | null,
  targetName: string | null
): Promise<ContainerBuilder> {
  const gifUrl = await pickRoleplayGif(category)
  const text =
    sourceName && targetName
      ? roleplaySentence(locale, category, sourceName, targetName)
      : undefined

  return buildRoleplayContainer(gifUrl, text)
}

async function resolveTargetName(message: Message, args: string[]): Promise<string | null> {
  const raw = args[0]
  if (!raw) return null

  const id = raw.match(MENTION_PATTERN)?.[1] ?? (USER_ID_PATTERN.test(raw) ? raw : null)
  if (!id) return null

  if (message.guild) {
    const member = await message.guild.members.fetch(id).catch(() => null)
    if (member) return getDisplayName(member)
  }

  const user = await message.client.users.fetch(id).catch(() => null)
  return user ? getDisplayName(user) : null
}

export async function runRoleplayPrefix(
  category: RoleplayCategory,
  message: Message,
  args: string[]
): Promise<void> {
  const locale = await resolveLocale(message.guildId)
  const sourceName = getDisplayName(message.member ?? message.author)
  const targetName = await resolveTargetName(message, args)

  const container = await buildRoleplayPayloadContainer(category, locale, sourceName, targetName)
  await message.reply({ components: [container], flags: MessageFlags.IsComponentsV2 })
}

export async function runRoleplaySlash(
  category: RoleplayCategory,
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const member = interaction.member
  const sourceName =
    member && 'displayName' in member ? getDisplayName(member) : getDisplayName(interaction.user)

  const targetMember = interaction.options.getMember('user')
  const targetName =
    targetMember && 'displayName' in targetMember
      ? getDisplayName(targetMember)
      : getDisplayName(interaction.options.getUser('user'))
  const locale = await resolveLocale(interaction.guildId)

  const container = await buildRoleplayPayloadContainer(category, locale, sourceName, targetName)
  await interaction.reply({ components: [container], flags: MessageFlags.IsComponentsV2 })
}

export function roleplaySubcommandLocalizations(
  category: RoleplayCategory
): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((locale) => [
      locale,
      translate(locale, 'roleplay.subcommand', { action: category })
    ])
  ) as Record<Locale, string>
}
