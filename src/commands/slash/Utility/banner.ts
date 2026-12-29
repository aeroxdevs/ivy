import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runUserImageSlash } from '@/utils/utility'

export default {
  data: new SlashCommandBuilder()
    .setName('banner')
    .setDescription(translate('en-US', 'banner.description'))
    .setDescriptionLocalizations(localize('banner.description'))
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'utility.option'))
        .setDescriptionLocalizations(localize('utility.option'))
    ),

  async execute(interaction) {
    await runUserImageSlash('banner', interaction)
  }
} satisfies SlashCommand
