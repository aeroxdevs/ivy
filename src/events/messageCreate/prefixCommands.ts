import { EmbedBuilder, type Message, type Client } from 'discord.js'
import type { Event } from '@/types/events'
import { hasPermission, checkCooldown, type PermissionContext } from '@/services/permissions'
import { resolvePrefix } from '@/services/prefix'
import { translate, type TranslationKey } from '@/i18n'
import { resolveLocale } from '@/services/locale'
import logger from '@/utils/logger'

const PERMISSION_KEYS: Record<string, TranslationKey | null> = {
  dev: 'permission.dev',
  admin: 'permission.admin',
  staff: 'permission.staff',
  member: null
}

export default {
  async execute(message: Message, client: Client): Promise<void> {
    if (message.author.bot || !message.guild) return

    const guildPrefix = await resolvePrefix(message.guildId)
    if (!message.content.startsWith(guildPrefix)) return

    const args = message.content.slice(guildPrefix.length).trim().split(/ +/)
    const commandName = args.shift()?.toLowerCase()
    if (!commandName) return

    const command = client.prefixCommands.get(commandName)
    if (!command) return

    const locale = await resolveLocale(message.guildId)

    const context: PermissionContext = {
      member: message.member,
      guildId: message.guildId
    }

    const allowed = await hasPermission(context, command.permission)
    if (!allowed) {
      const embed = new EmbedBuilder()
        .setColor('Red')
        .setDescription(
          translate(locale, PERMISSION_KEYS[command.permission] ?? 'permission.denied')
        )
      await message.reply({ embeds: [embed] })
      return
    }

    const remaining = checkCooldown({
      command: command.name,
      userId: message.author.id,
      guildId: message.guildId,
      cooldown: command.cooldown
    })
    if (remaining) {
      const embed = new EmbedBuilder()
        .setColor('Yellow')
        .setDescription(translate(locale, 'cooldown.command', { seconds: remaining }))
      await message.reply({ embeds: [embed] })
      return
    }

    try {
      await command.execute(message, args, client)
    } catch (error) {
      logger.error('Prefix command failed', {
        command: commandName,
        message: error instanceof Error ? error.message : 'Unknown error'
      })

      const embed = new EmbedBuilder()
        .setColor('Red')
        .setDescription(translate(locale, 'error.command'))

      await message.reply({ embeds: [embed] })
    }
  }
} satisfies Event<'messageCreate'>
