import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runModerationSlash } from '@/utils/moderation'

export default {
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription(translate('en-US', 'unban.description'))
    .setDescriptionLocalizations(localize('unban.description'))
    .addStringOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'moderation.userIdOption'))
        .setDescriptionLocalizations(localize('moderation.userIdOption'))
        .setRequired(true)
    ),

  permission: 'staff',

  async execute(interaction) {
    await runModerationSlash('unban', interaction)
  }
} satisfies SlashCommand
