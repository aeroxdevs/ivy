import { MessageFlags } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { resolveLocale } from '@/services/locale'
import { buildPingContainer } from '@/utils/ping'

export default {
  async execute(message, _args, client) {
    const locale = await resolveLocale(message.guildId)
    const websocketLatency = Math.round(client.ws.ping)

    await message.reply({
      components: [buildPingContainer(websocketLatency, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies PrefixCommand
