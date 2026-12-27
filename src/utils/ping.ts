import {
  ButtonBuilder,
  ButtonStyle,
  Colors,
  ContainerBuilder,
  SectionBuilder,
  TextDisplayBuilder
} from 'discord.js'
import { translate, type Locale } from '@/i18n'

export const PING_REFRESH_ID = 'ping:refresh'

export function buildPingContainer(websocketLatency: number, locale: Locale): ContainerBuilder {
  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            translate(locale, 'ping.websocket', { latency: websocketLatency })
          )
        )
        .setButtonAccessory(
          new ButtonBuilder()
            .setCustomId(PING_REFRESH_ID)
            .setLabel(translate(locale, 'ping.refresh'))
            .setStyle(ButtonStyle.Secondary)
        )
    )
}
