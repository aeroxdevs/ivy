import { EmbedBuilder, MessageFlags, PermissionFlagsBits } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { changePrefix, resolvePrefix } from '@/services/prefix'
import { buildPrefixChangedContainer, buildPrefixInfoContainer } from '@/utils/prefix'
import { PREFIX_PATTERN } from '@/utils/prefixValidation'

export default {
  async execute(message, args) {
    if (!message.guildId) return

    const locale = await resolveLocale(message.guildId)
    const current = await resolvePrefix(message.guildId)

    const replyError = (key: 'prefix.permission' | 'prefix.invalid' | 'prefix.usage') =>
      message.reply({
        embeds: [new EmbedBuilder().setColor('Red').setDescription(translate(locale, key))]
      })

    if (args[0]?.toLowerCase() !== 'set') {
      await message.reply({
        components: [buildPrefixInfoContainer(message.author.id, current, locale)],
        flags: MessageFlags.IsComponentsV2
      })
      return
    }

    if (!message.member?.permissions.has(PermissionFlagsBits.ManageGuild)) {
      await replyError('prefix.permission')
      return
    }

    const value = args[1]
    if (!value) {
      await message.reply({
        embeds: [
          new EmbedBuilder()
            .setColor('Red')
            .setDescription(translate(locale, 'prefix.usage', { prefix: current }))
        ]
      })
      return
    }

    if (!PREFIX_PATTERN.test(value)) {
      await replyError('prefix.invalid')
      return
    }

    await changePrefix(value, message.guildId)
    await message.reply({
      components: [buildPrefixChangedContainer(message.author.id, value, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies PrefixCommand
