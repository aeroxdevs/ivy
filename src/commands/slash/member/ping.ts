import { SlashCommandBuilder, EmbedBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'

export default {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription(translate('en-US', 'ping.description'))
    .setDescriptionLocalizations(localize('ping.description')),

  async execute(interaction) {
    const locale = await resolveLocale(interaction.guildId)
    const start = Date.now()
    await interaction.deferReply()
    const latency = Date.now() - start
    const apiLatency = Math.round(interaction.client.ws.ping)

    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor('Blue')
          .setTitle(translate(locale, 'ping.title'))
          .addFields(
            { name: translate(locale, 'ping.latency'), value: `${latency}ms`, inline: true },
            { name: translate(locale, 'ping.api'), value: `${apiLatency}ms`, inline: true }
          )
      ]
    })
  }
} satisfies SlashCommand
