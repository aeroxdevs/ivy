import type { Event } from '@/types/events'
import LastMessage from '@/models/LastMessage'

export default {
  async execute(message) {
    if (message.author.bot || !message.guildId) return

    await LastMessage.updateOne(
      { guildId: message.guildId, userId: message.author.id },
      { $set: { channelId: message.channelId, messageId: message.id } },
      { upsert: true }
    )
  }
} satisfies Event<'messageCreate'>
