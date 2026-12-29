import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ContainerBuilder,
  EmbedBuilder,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  MessageFlags,
  SeparatorBuilder,
  TextDisplayBuilder,
  escapeMarkdown,
  type ChatInputCommandInteraction,
  type Guild,
  type GuildMember,
  type Message,
  type User
} from 'discord.js'
import { translate, type Locale, type TranslationKey } from '@/i18n'
import { resolveLocale } from '@/services/locale'

export const UTILITY_COLOR = 0x7b7b7d

const IMAGE_SIZE = 4096
const USER_ID_PATTERN = /^\d{17,20}$/
const MENTION_PATTERN = /^<@!?(\d{17,20})>$/

type ImageFormat = 'png' | 'jpg' | 'webp'
type UserImageKind = 'avatar' | 'banner'
type GuildImageKind = 'guildbanner' | 'guildicon'

interface UserImageTarget {
  name: string
  id: string
  avatarUrl: (ext: ImageFormat) => string | null | undefined
  bannerUrl: (ext: ImageFormat) => string | null | undefined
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

function errorEmbed(locale: Locale, key: TranslationKey): EmbedBuilder {
  return new EmbedBuilder().setColor('Red').setDescription(translate(locale, key))
}

function asGuildMember(value: unknown): GuildMember | null {
  return value && typeof value === 'object' && 'displayName' in value && 'displayAvatarURL' in value
    ? (value as GuildMember)
    : null
}

function buildContainer(
  name: string | null,
  id: string | null,
  urlFor: (ext: ImageFormat) => string | null | undefined
): ContainerBuilder | null {
  const png = urlFor('png')
  const jpg = urlFor('jpg')
  const webp = urlFor('webp')
  if (!png || !jpg || !webp) return null

  const container = new ContainerBuilder().setAccentColor(UTILITY_COLOR)

  if (name && id) {
    container.addTextDisplayComponents(
      new TextDisplayBuilder().setContent(`### [${name}](https://discord.com/users/${id})`)
    )
  }

  return container
    .addMediaGalleryComponents(
      new MediaGalleryBuilder().addItems(new MediaGalleryItemBuilder().setURL(png))
    )
    .addSeparatorComponents(new SeparatorBuilder())
    .addActionRowComponents(
      new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('PNG').setURL(png),
        new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('JPG').setURL(jpg),
        new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel('WEBP').setURL(webp)
      )
    )
}

function userTarget(member: GuildMember | null, user: User): UserImageTarget {
  return {
    name: getDisplayName(member ?? user) ?? user.username,
    id: user.id,
    avatarUrl: (ext) =>
      member
        ? member.displayAvatarURL({ extension: ext, size: IMAGE_SIZE })
        : user.displayAvatarURL({ extension: ext, size: IMAGE_SIZE }),
    bannerUrl: (ext) => user.bannerURL({ extension: ext, size: IMAGE_SIZE })
  }
}

async function resolvePrefixTarget(
  message: Message,
  raw: string | undefined
): Promise<UserImageTarget | null> {
  if (!raw) return userTarget(message.member, message.author)

  const id = raw.match(MENTION_PATTERN)?.[1] ?? (USER_ID_PATTERN.test(raw) ? raw : null)
  if (!id) return null

  const member = message.guild ? await message.guild.members.fetch(id).catch(() => null) : null
  const user = member?.user ?? (await message.client.users.fetch(id).catch(() => null))
  if (!user) return null

  return userTarget(member, user)
}

function resolveSlashTarget(interaction: ChatInputCommandInteraction): UserImageTarget {
  const selectedUser = interaction.options.getUser('user')
  const member = selectedUser
    ? asGuildMember(interaction.options.getMember('user'))
    : asGuildMember(interaction.member)
  const user = selectedUser ?? interaction.user

  return userTarget(member, user)
}

function guildTargetUrls(kind: GuildImageKind, guild: Guild) {
  return (ext: ImageFormat): string | null =>
    kind === 'guildbanner'
      ? guild.bannerURL({ extension: ext, size: IMAGE_SIZE })
      : guild.iconURL({ extension: ext, size: IMAGE_SIZE })
}

async function withFreshBanner(
  target: UserImageTarget,
  fetchUser: () => Promise<User>
): Promise<UserImageTarget> {
  const user = await fetchUser().catch(() => null)
  if (!user) return target
  return { ...target, bannerUrl: (ext) => user.bannerURL({ extension: ext, size: IMAGE_SIZE }) }
}

export async function runUserImagePrefix(
  kind: UserImageKind,
  message: Message,
  args: string[]
): Promise<void> {
  const locale = await resolveLocale(message.guildId)
  let target = await resolvePrefixTarget(message, args[0])

  if (!target) {
    await message.reply({ embeds: [errorEmbed(locale, 'utility.userNotFound')] })
    return
  }

  if (kind === 'banner') {
    const id = target.id
    target = await withFreshBanner(target, () => message.client.users.fetch(id, { force: true }))
  }

  const container = buildContainer(
    target.name,
    target.id,
    kind === 'avatar' ? target.avatarUrl : target.bannerUrl
  )

  if (!container) {
    await message.reply({
      embeds: [errorEmbed(locale, kind === 'banner' ? 'utility.noBanner' : 'utility.unavailable')]
    })
    return
  }

  await message.reply({ components: [container], flags: MessageFlags.IsComponentsV2 })
}

export async function runUserImageSlash(
  kind: UserImageKind,
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const locale = await resolveLocale(interaction.guildId)
  let target = resolveSlashTarget(interaction)

  if (kind === 'banner') {
    const id = target.id
    target = await withFreshBanner(target, () =>
      interaction.client.users.fetch(id, { force: true })
    )
  }

  const container = buildContainer(
    target.name,
    target.id,
    kind === 'avatar' ? target.avatarUrl : target.bannerUrl
  )

  if (!container) {
    await interaction.reply({
      embeds: [errorEmbed(locale, kind === 'banner' ? 'utility.noBanner' : 'utility.unavailable')]
    })
    return
  }

  await interaction.reply({ components: [container], flags: MessageFlags.IsComponentsV2 })
}

export async function runGuildImagePrefix(kind: GuildImageKind, message: Message): Promise<void> {
  const locale = await resolveLocale(message.guildId)

  if (!message.guild) {
    await message.reply({ embeds: [errorEmbed(locale, 'error.guildOnly')] })
    return
  }

  const container = buildContainer(null, null, guildTargetUrls(kind, message.guild))

  if (!container) {
    const key = kind === 'guildbanner' ? 'utility.noGuildBanner' : 'utility.noGuildIcon'
    await message.reply({ embeds: [errorEmbed(locale, key)] })
    return
  }

  await message.reply({ components: [container], flags: MessageFlags.IsComponentsV2 })
}

export async function runGuildImageSlash(
  kind: GuildImageKind,
  interaction: ChatInputCommandInteraction
): Promise<void> {
  const locale = await resolveLocale(interaction.guildId)

  if (!interaction.guild) {
    await interaction.reply({ embeds: [errorEmbed(locale, 'error.guildOnly')] })
    return
  }

  const container = buildContainer(null, null, guildTargetUrls(kind, interaction.guild))

  if (!container) {
    const key = kind === 'guildbanner' ? 'utility.noGuildBanner' : 'utility.noGuildIcon'
    await interaction.reply({ embeds: [errorEmbed(locale, key)] })
    return
  }

  await interaction.reply({ components: [container], flags: MessageFlags.IsComponentsV2 })
}
