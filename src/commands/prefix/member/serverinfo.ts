import { MessageFlags } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { resolveLocale } from '@/services/locale'
import { buildServerInfoContainer } from '@/utils/serverinfo'

export default {
  aliases: ['si'],
  category: 'utility',

  async execute(message) {
    if (!message.guild) return

    const locale = await resolveLocale(message.guildId)

    await message.reply({
      components: [buildServerInfoContainer(message.guild, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies PrefixCommand
