import { MessageFlags, SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { buildHelpHomeContainer } from '@/utils/help'

export default {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription(translate('en-US', 'help.description'))
    .setDescriptionLocalizations(localize('help.description')),

  async execute(interaction) {
    const locale = await resolveLocale(interaction.guildId)

    await interaction.reply({
      components: [buildHelpHomeContainer(locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies SlashCommand
