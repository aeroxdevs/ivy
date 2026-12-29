import { MessageFlags, SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { buildBotInfoContainer } from '@/utils/botinfo'

export default {
  data: new SlashCommandBuilder()
    .setName('botinfo')
    .setDescription(translate('en-US', 'botinfo.description'))
    .setDescriptionLocalizations(localize('botinfo.description')),

  async execute(interaction) {
    await interaction.reply({
      components: [buildBotInfoContainer(interaction.client)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies SlashCommand
