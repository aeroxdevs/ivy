import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runModerationSlash } from '@/utils/moderation'

export default {
  data: new SlashCommandBuilder()
    .setName('softban')
    .setDescription(translate('en-US', 'softban.description'))
    .setDescriptionLocalizations(localize('softban.description'))
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'moderation.userOption'))
        .setDescriptionLocalizations(localize('moderation.userOption'))
        .setRequired(true)
    ),

  permission: 'staff',

  async execute(interaction) {
    await runModerationSlash('softban', interaction)
  }
} satisfies SlashCommand
