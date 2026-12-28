import {
  ActionRowBuilder,
  Colors,
  ContainerBuilder,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  SeparatorBuilder,
  StringSelectMenuBuilder,
  TextDisplayBuilder
} from 'discord.js'
import { translate, type Locale, type TranslationKey } from '@/i18n'

export const HELP_SELECT_ID = 'help:select'
export const HELP_BANNER_URL =
  'https://raw.githubusercontent.com/shinoholic/ivy/main/assets/banner.png'

export type HelpCategory = 'general' | 'settings'
export type HelpView = HelpCategory | 'home'

interface HelpCategoryInfo {
  labelKey: TranslationKey
  commands: string[]
}

export const HELP_CATEGORIES: Record<HelpCategory, HelpCategoryInfo> = {
  general: {
    labelKey: 'help.category.general',
    commands: ['help', 'ping']
  },
  settings: {
    labelKey: 'help.category.settings',
    commands: ['prefix', 'language']
  }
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

export function buildHelpHomeContainer(locale: Locale): ContainerBuilder {
  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addMediaGalleryComponents(
      new MediaGalleryBuilder().addItems(new MediaGalleryItemBuilder().setURL(HELP_BANNER_URL))
    )
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        '-# **Your all-in-one Discord bot for effortless server control and a better community experience.**'
      )
    )
    .addSeparatorComponents(new SeparatorBuilder())
    .addSeparatorComponents(new SeparatorBuilder())
    .addActionRowComponents(buildMenu(locale, 'home'))
    .addSeparatorComponents(new SeparatorBuilder())
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent('-# Developed by **[shinoholic](https://shino.bond)**')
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
