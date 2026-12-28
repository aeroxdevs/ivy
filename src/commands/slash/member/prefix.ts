import { EmbedBuilder, MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { changePrefix, resolvePrefix } from '@/services/prefix'
import { buildPrefixChangedContainer, buildPrefixInfoContainer } from '@/utils/prefix'
import { PREFIX_PATTERN } from '@/utils/prefixValidation'

export default {
  data: new SlashCommandBuilder()
    .setName('prefix')
    .setDescription(translate('en-US', 'prefix.description'))
    .setDescriptionLocalizations(localize('prefix.description'))
    .addSubcommand((sub) =>
      sub
        .setName('set')
        .setDescription(translate('en-US', 'prefix.set.description'))
        .setDescriptionLocalizations(localize('prefix.set.description'))
        .addStringOption((opt) =>
          opt
            .setName('prefix')
            .setDescription(translate('en-US', 'prefix.set.option'))
            .setDescriptionLocalizations(localize('prefix.set.option'))
            .setRequired(true)
        )
    ),

  async execute(interaction) {
    const locale = await resolveLocale(interaction.guildId)

    if (!interaction.guildId) {
      await interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor('Red')
            .setDescription(translate(locale, 'error.guildOnly'))
        ]
      })
      return
    }

    if (interaction.options.getSubcommand(false) === 'set') {
      if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
        await interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setColor('Red')
              .setDescription(translate(locale, 'prefix.permission'))
          ]
        })
        return
      }

      const value = interaction.options.getString('prefix', true)

      if (!PREFIX_PATTERN.test(value)) {
        await interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setColor('Red')
              .setDescription(translate(locale, 'prefix.invalid'))
          ]
        })
        return
      }

      await changePrefix(value, interaction.guildId)
      await interaction.reply({
        components: [buildPrefixChangedContainer(interaction.user.id, value, locale)],
        flags: MessageFlags.IsComponentsV2
      })
      return
    }

    const current = await resolvePrefix(interaction.guildId)
    await interaction.reply({
      components: [buildPrefixInfoContainer(interaction.user.id, current, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies SlashCommand
