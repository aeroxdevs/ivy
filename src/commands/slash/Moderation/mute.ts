import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { runModerationSlash } from '@/utils/moderation'

export default {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription(translate('en-US', 'mute.description'))
    .setDescriptionLocalizations(localize('mute.description'))
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'moderation.userOption'))
        .setDescriptionLocalizations(localize('moderation.userOption'))
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName('time')
        .setDescription(translate('en-US', 'moderation.timeOption'))
        .setDescriptionLocalizations(localize('moderation.timeOption'))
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
    await runModerationSlash('mute', interaction)
  }
} satisfies SlashCommand
