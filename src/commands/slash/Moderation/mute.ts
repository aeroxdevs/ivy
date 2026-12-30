import { EmbedBuilder, GuildMember, SlashCommandBuilder, type ColorResolvable } from 'discord.js'
import type { SlashCommand } from '@/types/commands'
import { localize, translate, type TranslationKey } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { muteMember, resolveMember, validateMute } from '@/services/moderation'

export default {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription(translate('en-US', 'mute.description'))
    .setDescriptionLocalizations(localize('mute.description'))
    .addUserOption((option) =>
      option
        .setName('user')
        .setDescription(translate('en-US', 'mute.optionUser'))
        .setDescriptionLocalizations(localize('mute.optionUser'))
        .setRequired(true)
    )
    .addStringOption((option) =>
      option
        .setName('reason')
        .setDescription(translate('en-US', 'mute.optionReason'))
        .setDescriptionLocalizations(localize('mute.optionReason'))
    ),

  permission: 'staff',

  async execute(interaction) {
    const locale = await resolveLocale(interaction.guildId)

    const reply = (color: ColorResolvable, key: TranslationKey, vars?: Record<string, string>) =>
      interaction.reply({
        embeds: [new EmbedBuilder().setColor(color).setDescription(translate(locale, key, vars))]
      })

    if (!interaction.guild) return reply('Red', 'error.guildOnly')

    const moderator =
      interaction.member instanceof GuildMember
        ? interaction.member
        : await resolveMember(interaction.guild, interaction.user.id)
    if (!moderator) return reply('Red', 'permission.denied')

    const user = interaction.options.getUser('user', true)
    const target = await resolveMember(interaction.guild, user.id)
    if (!target) return reply('Red', 'mute.memberNotFound')

    const error = await validateMute(interaction.guild, moderator, target)
    if (error) return reply('Red', `mute.${error}` as TranslationKey)

    const reason = interaction.options.getString('reason')?.trim() || undefined
    await muteMember(target, reason)

    return reply('Green', reason ? 'mute.successReason' : 'mute.success', {
      user: `<@${target.id}>`,
      reason: reason ?? ''
    })
  }
} satisfies SlashCommand
