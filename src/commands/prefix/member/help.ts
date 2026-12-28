import { MessageFlags } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { resolveLocale } from '@/services/locale'
import { buildHelpHomeContainer } from '@/utils/help'

export default {
  async execute(message) {
    const locale = await resolveLocale(message.guildId)

    await message.reply({
      components: [buildHelpHomeContainer(locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies PrefixCommand
