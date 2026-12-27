import {
  ButtonBuilder,
  ButtonStyle,
  Colors,
  ContainerBuilder,
  SectionBuilder,
  TextDisplayBuilder
} from 'discord.js'

export const PING_REFRESH_ID = 'ping:refresh'

export function buildPingContainer(websocketLatency: number): ContainerBuilder {
  return new ContainerBuilder()
    .setAccentColor(Colors.White)
    .addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            `My **websocket** latency is **${websocketLatency}** ms.`
          )
        )
        .setButtonAccessory(
          new ButtonBuilder()
            .setCustomId(PING_REFRESH_ID)
            .setLabel('Refresh')
            .setStyle(ButtonStyle.Secondary)
        )
    )
}
