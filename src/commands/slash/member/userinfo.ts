import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { resolveUser, getLastMessageUrl } from '@/services/userinfo'
import { buildUserInfoContainer } from '@/utils/userinfo'

export default {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription(translate('en-US', 'userinfo.description'))
    .setDescriptionLocalizations(localize('userinfo.description'))
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'userinfo.optionUser'))
        .setDescriptionLocalizations(localize('userinfo.optionUser'))
    )
    .addStringOption((option) =>
      option
        .setName('query')
        .setDescription(translate('en-US', 'userinfo.optionQuery'))
        .setDescriptionLocalizations(localize('userinfo.optionQuery'))
    ),

  category: 'utility',

  async execute(interaction, client) {
    const locale = await resolveLocale(interaction.guildId)

    if (!interaction.guild) {
      await interaction.reply({
        embeds: [
          new EmbedBuilder().setColor('Red').setDescription(translate(locale, 'error.guildOnly'))
        ]
      })
      return
    }

    const query =
      interaction.options.getUser('user') ??
      interaction.options.getString('query') ??
      interaction.user
    const resolved = await resolveUser(client, interaction.guild, query)

    if (!resolved) {
      await interaction.reply({
        embeds: [
          new EmbedBuilder().setColor('Red').setDescription(translate(locale, 'userinfo.notFound'))
        ]
      })
      return
    }

    const lastMessageUrl = resolved.member
      ? await getLastMessageUrl(interaction.guild.id, resolved.user.id)
      : null

    await interaction.reply({
      components: [buildUserInfoContainer({ ...resolved, lastMessageUrl }, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies SlashCommand
