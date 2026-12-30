// Help menu categories and containers
import fs from 'fs'
import path from 'path'
import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  CollapsibleBuilder,
  CollapsibleItemBuilder,
  Colors,
  ContainerBuilder,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  SeparatorBuilder,
  StringSelectMenuBuilder,
  TextDisplayBuilder
} from 'discord.js'
import { translate, type Locale, type TranslationKey } from '@/i18n'
import { ROLEPLAY_CATEGORIES } from '@/utils/roleplay'
import { SUPPORT_SERVER_URL } from '@/utils/prefix'

export const HELP_SELECT_ID = 'help:select'
export const SOURCE_CODE_URL = 'https://github.com/shinoholic/ivy'
export const HELP_BANNER_NAME = 'banner.png'
export const HELP_BANNER_URL = `attachment://${HELP_BANNER_NAME}`

export type HelpCategory = 'utility' | 'moderation' | 'roleplay' | 'settings'
export type HelpView = HelpCategory | 'home'

interface HelpCategoryInfo {
  labelKey: TranslationKey
  commands: string[]
}

export const HELP_CATEGORIES: Record<HelpCategory, HelpCategoryInfo> = {
  utility: {
    labelKey: 'help.category.utility',
    commands: [
      'help',
      'ping',
      'botinfo',
      'userinfo',
      'serverinfo',
      'avatar',
      'banner',
      'guildbanner',
      'guildicon'
    ]
  },
  moderation: {
    labelKey: 'help.category.moderation',
    commands: ['mute']
  },
  roleplay: {
    labelKey: 'help.category.roleplay',
    commands: [...ROLEPLAY_CATEGORIES]
  },
  settings: {
    labelKey: 'help.category.settings',
    commands: ['prefix', 'language']
  }
}

export function helpBannerFiles(): { attachment: string; name: string }[] {
  const file = path.join(process.cwd(), 'assets', HELP_BANNER_NAME)
  return fs.existsSync(file) ? [{ attachment: file, name: HELP_BANNER_NAME }] : []
}

function buildMenu(locale: Locale, view: HelpView): ActionRowBuilder<StringSelectMenuBuilder> {
  const menu = new StringSelectMenuBuilder()
    .setCustomId(HELP_SELECT_ID)
    .setPlaceholder(translate(locale, 'help.placeholder'))

  if (view !== 'home') {
    menu.addOptions({
      label: translate(locale, 'help.home'),
      value: 'home'
    })
  }

  for (const [value, info] of Object.entries(HELP_CATEGORIES) as [
    HelpCategory,
    HelpCategoryInfo
  ][]) {
    menu.addOptions({
      label: translate(locale, info.labelKey),
      value,
      default: view === value
    })
  }

  return new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(menu)
}

export function buildHelpHomeContainer(locale: Locale, includeBanner = true): ContainerBuilder {
  const container = new ContainerBuilder().setAccentColor(Colors.White)

  if (includeBanner) {
    container.addMediaGalleryComponents(
      new MediaGalleryBuilder().addItems(new MediaGalleryItemBuilder().setURL(HELP_BANNER_URL))
    )
  }

  return container
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        '-# **Your all-in-one Discord bot for effortless server control and a better community experience.**'
      )
    )
    .addActionRowComponents(
      new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel('Source Code')
          .setURL(SOURCE_CODE_URL),
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel('Support')
          .setURL(SUPPORT_SERVER_URL)
      )
    )
    .addSeparatorComponents(new SeparatorBuilder())
    .addActionRowComponents(buildMenu(locale, 'home'))
    .addSeparatorComponents(new SeparatorBuilder())
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        '-# Use **`,help (command)`** for details about a specific command.'
      )
    )
}

export function buildHelpCategoryContainer(
  category: HelpCategory,
  locale: Locale
): ContainerBuilder {
  const info = HELP_CATEGORIES[category]

  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(`### ${translate(locale, info.labelKey)}`)
    )
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(info.commands.map((name) => `\`${name}\``).join(' '))
    )
    .addSeparatorComponents(new SeparatorBuilder())
    .addActionRowComponents(buildMenu(locale, category))
}

export interface CommandHelpOptions {
  name: string
  description: string
  aliases: string[]
  permissions: string
  syntax: string
}

export function buildCommandHelpContainer(
  locale: Locale,
  options: CommandHelpOptions
): ContainerBuilder {
  const item = new CollapsibleItemBuilder()
    .setLabel(translate(locale, 'help.command.title', { command: options.name }))
    .setDescription(translate(locale, 'help.command.expand'))
    .addTextDisplayComponents(new TextDisplayBuilder().setContent(`> ${options.description}`))
    .addSeparatorComponents(new SeparatorBuilder())
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `**${translate(locale, 'help.command.aliases')}:** ${options.aliases
          .map((alias) => `\`${alias}\``)
          .join(', ')}`
      )
    )
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `**${translate(locale, 'help.command.permissions')}:** ${options.permissions}`
      )
    )

  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addCollapsibleComponents(new CollapsibleBuilder().addItems(item))
    .addSeparatorComponents(new SeparatorBuilder())
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `\`\`\`\n${translate(locale, 'help.command.syntax', { syntax: options.syntax })}\n\`\`\``
      )
    )
}
