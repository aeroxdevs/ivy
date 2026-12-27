import { EmbedBuilder } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'

export default {
  async execute(message, _args, client) {
    const locale = await resolveLocale(message.guildId)
    const start = Date.now()
    const sent = await message.reply(translate(locale, 'ping.calculating'))
    const latency = Date.now() - start
    const apiLatency = Math.round(client.ws.ping)

    await sent.edit({
      content: '',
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
} satisfies PrefixCommand
