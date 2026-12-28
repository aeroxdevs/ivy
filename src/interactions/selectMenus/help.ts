import { MessageFlags } from 'discord.js'
import type { StringSelectMenuHandler } from '@/types/interactions'
import { resolveLocale } from '@/services/locale'
import {
  HELP_CATEGORIES,
  buildHelpCategoryContainer,
  buildHelpHomeContainer,
  helpBannerFiles,
  type HelpCategory
} from '@/utils/help'

export default {
  async execute(interaction) {
    if (!interaction.isStringSelectMenu()) return

    const locale = await resolveLocale(interaction.guildId)
    const value = interaction.values[0]
    const isCategory = value in HELP_CATEGORIES
    const files = isCategory ? [] : helpBannerFiles()

    const container = isCategory
      ? buildHelpCategoryContainer(value as HelpCategory, locale)
      : buildHelpHomeContainer(locale, files.length > 0)

    await interaction.update({
      components: [container],
      files,
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies StringSelectMenuHandler
