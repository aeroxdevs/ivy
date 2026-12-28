import { MessageFlags } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { resolveLocale } from '@/services/locale'
import { buildHelpHomeContainer, helpBannerFiles } from '@/utils/help'

export default {
  async execute(message) {
    const locale = await resolveLocale(message.guildId)
    const files = helpBannerFiles()

    await message.reply({
      components: [buildHelpHomeContainer(locale, files.length > 0)],
      files,
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies PrefixCommand
