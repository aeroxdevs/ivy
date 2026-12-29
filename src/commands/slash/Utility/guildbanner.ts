import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runGuildImageSlash } from '@/utils/utility'

export default {
  data: new SlashCommandBuilder()
    .setName('guildbanner')
    .setDescription(translate('en-US', 'guildbanner.description'))
    .setDescriptionLocalizations(localize('guildbanner.description')),

  async execute(interaction) {
    await runGuildImageSlash('guildbanner', interaction)
  }
} satisfies SlashCommand
