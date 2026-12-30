import { EmbedBuilder, type ColorResolvable } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { translate, type TranslationKey } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { resolvePrefix } from '@/services/prefix'
import { muteMember, parseMemberId, resolveMember, validateMute } from '@/services/moderation'

export default {
  permission: 'staff',

  async execute(message, args) {
    if (!message.guild || !message.member) return

    const locale = await resolveLocale(message.guildId)

    const reply = (color: ColorResolvable, key: TranslationKey, vars?: Record<string, string>) =>
      message.reply({
        embeds: [new EmbedBuilder().setColor(color).setDescription(translate(locale, key, vars))]
      })

    const id = parseMemberId(args[0])
    if (!id) {
      return reply('Red', 'mute.usage', { prefix: await resolvePrefix(message.guildId) })
    }

    const target = await resolveMember(message.guild, id)
    if (!target) return reply('Red', 'mute.memberNotFound')

    const error = validateMute(message.guild, message.member, target)
    if (error) return reply('Red', `mute.${error}` as TranslationKey)

    const reason = args.slice(1).join(' ').trim() || undefined
    await muteMember(target, reason)

    const user = `<@${target.id}>`
    return reply('Green', reason ? 'mute.successReason' : 'mute.success', {
      user,
      reason: reason ?? ''
    })
  }
} satisfies PrefixCommand
