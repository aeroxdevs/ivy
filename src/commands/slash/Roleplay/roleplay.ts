import { SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import {
  SLASH_ROLEPLAY_CATEGORIES,
  roleplaySubcommandLocalizations,
  runRoleplaySlash,
  type RoleplayCategory
} from '@/utils/roleplay'

const data = new SlashCommandBuilder()
  .setName('roleplay')
  .setDescription(translate('en-US', 'roleplay.description'))
  .setDescriptionLocalizations(localize('roleplay.description'))

for (const category of SLASH_ROLEPLAY_CATEGORIES) {
  data.addSubcommand((sub) =>
    sub
      .setName(category)
      .setDescription(translate('en-US', 'roleplay.subcommand', { action: category }))
      .setDescriptionLocalizations(roleplaySubcommandLocalizations(category))
      .addUserOption((option) =>
        option
          .setName('user')
          .setDescription(translate('en-US', 'roleplay.option'))
          .setDescriptionLocalizations(localize('roleplay.option'))
      )
  )
}

export default {
  data,

  async execute(interaction) {
    const category = interaction.options.getSubcommand() as RoleplayCategory
    await runRoleplaySlash(category, interaction)
  }
} satisfies SlashCommand
