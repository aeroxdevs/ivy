import { MessageFlags } from 'discord.js'
import type { StringSelectMenuHandler } from '@/types/interactions'
import { resolveLocale } from '@/services/locale'
import {
  HELP_CATEGORIES,
  buildHelpCategoryContainer,
  buildHelpHomeContainer,
  type HelpCategory
} from '@/utils/help'

export default {
  async execute(interaction) {
    if (!interaction.isStringSelectMenu()) return

    const locale = await resolveLocale(interaction.guildId)
    const value = interaction.values[0]
    const isCategory = value in HELP_CATEGORIES

    const container = isCategory
      ? buildHelpCategoryContainer(value as HelpCategory, locale)
      : buildHelpHomeContainer(locale)

    await interaction.update({
      components: [container],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies StringSelectMenuHandler
