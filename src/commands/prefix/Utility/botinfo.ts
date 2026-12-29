import { MessageFlags } from 'discord.js'
import type { PrefixCommand } from '@/types/commands'
import { buildBotInfoContainer } from '@/utils/botinfo'

export default {
  aliases: ['bi'],
  async execute(message, _args, client) {
    await message.reply({
      components: [buildBotInfoContainer(client)],
      flags: MessageFlags.IsComponentsV2
    })
  }
} satisfies PrefixCommand
