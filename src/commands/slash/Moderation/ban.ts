import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runModerationSlash } from '@/utils/moderation'

export default {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription(translate('en-US', 'ban.description'))
    .setDescriptionLocalizations(localize('ban.description'))
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'moderation.userOption'))
        .setDescriptionLocalizations(localize('moderation.userOption'))
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName('reason')
        .setDescription(translate('en-US', 'moderation.reasonOption'))
        .setDescriptionLocalizations(localize('moderation.reasonOption'))
    ),

  permission: 'staff',

  async execute(interaction) {
    await runModerationSlash('ban', interaction)
  }
} satisfies SlashCommand
