import { EmbedBuilder, MessageFlags } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { translate } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import { resolveUser, getLastMessageUrl } from '@/services/userinfo'
import { buildUserInfoContainer } from '@/utils/userinfo'

export default {
  aliases: ['ui'],
  category: 'utility',

  async execute(message, args, client) {
    if (!message.guild) return

    const locale = await resolveLocale(message.guildId)
    const query = args.join(' ').trim() || message.author
    const resolved = await resolveUser(client, message.guild, query)

    if (!resolved) {
      await message.reply({
        embeds: [
          new EmbedBuilder().setColor('Red').setDescription(translate(locale, 'userinfo.notFound'))
        ]
      })
      return
    }

    const lastMessageUrl = resolved.member
      ? await getLastMessageUrl(message.guild.id, resolved.user.id)
      : null

    await message.reply({
      components: [buildUserInfoContainer({ ...resolved, lastMessageUrl }, locale)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies PrefixCommand
