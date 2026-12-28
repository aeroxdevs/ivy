import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Colors,
  ContainerBuilder,
  SeparatorBuilder,
  TextDisplayBuilder
} from 'discord.js'
import { translate, type Locale } from '@/i18n'

export const SUPPORT_SERVER_URL = 'https://discord.gg/aerox'

export function buildPrefixChangedContainer(
  userId: string,
  prefix: string,
  locale: Locale
): ContainerBuilder {
  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        translate(locale, 'prefix.changed', {
          user: `<@${userId}>`,
          url: SUPPORT_SERVER_URL,
          prefix
        })
      )
    )
}

export function buildPrefixInfoContainer(
  userId: string,
  prefix: string,
  locale: Locale
): ContainerBuilder {
  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        translate(locale, 'prefix.current', {
          user: `<@${userId}>`,
          url: SUPPORT_SERVER_URL,
          prefix
        })
      )
    )
}

export function buildPrefixMentionContainer(
  userId: string,
  guildName: string,
  prefix: string,
  locale: Locale
): ContainerBuilder {
  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        translate(locale, 'prefix.mention', {
          user: `<@${userId}>`,
          guild: guildName,
          prefix
        })
      )
    )
    .addSeparatorComponents(new SeparatorBuilder())
    .addActionRowComponents(
      new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder()
          .setStyle(ButtonStyle.Link)
          .setLabel(translate(locale, 'prefix.support'))
          .setURL(SUPPORT_SERVER_URL)
      )
    )
}
