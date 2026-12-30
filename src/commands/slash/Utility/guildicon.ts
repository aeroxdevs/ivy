import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runGuildImageSlash } from '@/utils/utility'

export default {
  data: new SlashCommandBuilder()
    .setName('guildicon')
    .setDescription(translate('en-US', 'guildicon.description'))
    .setDescriptionLocalizations(localize('guildicon.description')),

  async execute(interaction) {
    await runGuildImageSlash('guildicon', interaction)
  }
} satisfies SlashCommand
