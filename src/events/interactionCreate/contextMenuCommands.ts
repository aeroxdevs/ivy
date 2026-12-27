import { EmbedBuilder } from 'discord.js'
import type { Event } from '@/types/events'
import { hasPermission, checkCooldown } from '@/services/permissions'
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
  async execute(interaction, client) {
    if (!interaction.isContextMenuCommand()) return

    const command = client.contextMenuCommands.get(interaction.commandName)
    if (!command) return

    const locale = await resolveLocale(interaction.guildId)

    const allowed = await hasPermission(interaction, command.permission)
    if (!allowed) {
      const embed = new EmbedBuilder()
        .setColor('Red')
        .setDescription(
          translate(locale, PERMISSION_KEYS[command.permission] ?? 'permission.denied')
        )
      await interaction.reply({ embeds: [embed] })
      return
    }

    const remaining = checkCooldown({
      command: interaction.commandName,
      userId: interaction.user.id,
      guildId: interaction.guildId,
      cooldown: command.cooldown
    })
    if (remaining) {
      const embed = new EmbedBuilder()
        .setColor('Yellow')
        .setDescription(translate(locale, 'cooldown.command', { seconds: remaining }))
      await interaction.reply({ embeds: [embed] })
      return
    }

    try {
      await command.execute(interaction, client)
    } catch (error) {
      logger.error('Context command failed', {
        command: interaction.commandName,
        user: interaction.user.tag,
        message: error instanceof Error ? error.message : 'Unknown error',
        at:
          error instanceof Error
            ? (error.stack?.split('\n')[1]?.match(/([^/]+:\d+:\d+)/)?.[1] ?? 'unknown')
            : 'unknown'
      })

      const embed = new EmbedBuilder()
        .setColor('Red')
        .setDescription(translate(locale, 'error.command'))

      const reply = { embeds: [embed] }
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply)
      } else {
        await interaction.reply(reply)
      }
    }
  }
} satisfies Event<'interactionCreate'>
