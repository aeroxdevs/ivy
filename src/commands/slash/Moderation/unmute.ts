import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runModerationSlash } from '@/utils/moderation'

export default {
  data: new SlashCommandBuilder()
    .setName('unmute')
    .setDescription(translate('en-US', 'unmute.description'))
    .setDescriptionLocalizations(localize('unmute.description'))
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'moderation.userOption'))
        .setDescriptionLocalizations(localize('moderation.userOption'))
        .setRequired(true)
    ),

  permission: 'staff',

  async execute(interaction) {
    await runModerationSlash('unmute', interaction)
  }
} satisfies SlashCommand
