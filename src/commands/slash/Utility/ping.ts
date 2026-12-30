import { MessageFlags, SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { buildPingContainer } from '@/utils/ping'

export default {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription(translate('en-US', 'ping.description'))
    .setDescriptionLocalizations(localize('ping.description')),

  async execute(interaction) {
    const locale = await resolveLocale(interaction.guildId)
    const websocketLatency = Math.round(interaction.client.ws.ping)

    await interaction.reply({
      components: [buildPingContainer(websocketLatency, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies SlashCommand
