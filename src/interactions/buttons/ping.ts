import { MessageFlags } from 'discord.js'
import type { ButtonHandler } from '@/types/interactions'
import { resolveLocale } from '@/services/locale'
import { buildPingContainer } from '@/utils/ping'

export default {
  async execute(interaction, _params, client) {
    const locale = await resolveLocale(interaction.guildId)
    const websocketLatency = Math.round(client.ws.ping)

    await interaction.update({
      components: [buildPingContainer(websocketLatency, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies ButtonHandler
