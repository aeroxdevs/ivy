import test from 'node:test'
import assert from 'node:assert/strict'
import { PermissionFlagsBits, type Guild, type GuildMember } from 'discord.js'
import {
  MUTE_DURATION_MS,
  muteMember,
  parseMemberId,
  resolveMember,
  validateMute
} from '@/services/moderation'

const GUILD_ID = '1553010874850087024'
const BOT_ID = '999999999999999999'
const MOD_ID = '251128991589728266'
const TARGET_ID = '251128991589728267'
const OWNER_ID = '251128991589728268'

type MockMember = GuildMember & { timeoutCall?: { duration: number; reason?: string } }

function mockRole(position: number) {
  return {
    position,
    comparePositionTo: (other: { position: number }) => position - other.position
  }
}

function mockMember(id: string, permissions: bigint[] = [], position = 1): MockMember {
  const member = {
    id,
    permissions: { has: (flag: bigint) => permissions.includes(flag) },
    roles: { highest: mockRole(position) },
    async timeout(duration: number, reason?: string) {
      member.timeoutCall = { duration, reason }
    },
    timeoutCall: undefined as { duration: number; reason?: string } | undefined
  }
  return member as unknown as MockMember
}

function mockGuild(members: GuildMember[] = []): Guild {
  const cache = new Map(members.map((member) => [member.id, member]))
  const bot = mockMember(BOT_ID, [PermissionFlagsBits.Administrator], 10)
  return {
    id: GUILD_ID,
    ownerId: OWNER_ID,
    members: {
      me: bot,
      cache: { get: (id: string) => cache.get(id) },
      fetch: async (id: string) => {
        const member = cache.get(id)
        if (!member) throw new Error('Unknown Member')
        return member
      },
      fetchMe: async () => bot
    }
  } as unknown as Guild
}

const CAN_MUTE = [PermissionFlagsBits.ModerateMembers]

test('parseMemberId accepts mentions and ids but not names', () => {
  assert.equal(parseMemberId(`<@${TARGET_ID}>`), TARGET_ID)
  assert.equal(parseMemberId(`<@!${TARGET_ID}>`), TARGET_ID)
  assert.equal(parseMemberId(TARGET_ID), TARGET_ID)
  assert.equal(parseMemberId('  <@251128991589728267>  '), TARGET_ID)
  assert.equal(parseMemberId('ayliee'), null)
  assert.equal(parseMemberId('@ayliee'), null)
  assert.equal(parseMemberId('123'), null)
  assert.equal(parseMemberId(undefined), null)
})

test('validateMute needs the Moderate Members permission', async () => {
  const moderator = mockMember(MOD_ID, [], 5)
  const target = mockMember(TARGET_ID, [], 1)
  assert.equal(
    await validateMute(mockGuild([moderator, target]), moderator, target),
    'noPermission'
  )
})

test('validateMute rejects muting yourself', async () => {
  const moderator = mockMember(MOD_ID, CAN_MUTE, 5)
  assert.equal(await validateMute(mockGuild([moderator]), moderator, moderator), 'cannotMuteSelf')
})

test('validateMute rejects the owner and members with an equal or higher role', async () => {
  const moderator = mockMember(MOD_ID, CAN_MUTE, 5)
  const owner = mockMember(OWNER_ID, CAN_MUTE, 1)
  const higher = mockMember('251128991589728269', [], 6)
  const equal = mockMember('251128991589728270', [], 5)
  const guild = mockGuild([moderator, owner, higher, equal])

  assert.equal(await validateMute(guild, moderator, owner), 'cannotMuteHigher')
  assert.equal(await validateMute(guild, moderator, higher), 'cannotMuteHigher')
  assert.equal(await validateMute(guild, moderator, equal), 'cannotMuteHigher')
})

test('validateMute rejects a target above the bot role', async () => {
  const moderator = mockMember(MOD_ID, CAN_MUTE, 10)
  const target = mockMember(TARGET_ID, [], 10)
  const guild = mockGuild([moderator, target])
  assert.equal(await validateMute(guild, moderator, target), 'cannotMuteHigher')
})

test('validateMute allows a lower role member', async () => {
  const moderator = mockMember(MOD_ID, CAN_MUTE, 5)
  const target = mockMember(TARGET_ID, [], 1)
  assert.equal(await validateMute(mockGuild([moderator, target]), moderator, target), null)
})

test('resolveMember uses the cache, then fetch, and returns null when missing', async () => {
  const target = mockMember(TARGET_ID)
  const guild = mockGuild([target])

  assert.equal(await resolveMember(guild, TARGET_ID), target)
  assert.equal(await resolveMember(guild, '251128991589728299'), null)
})

test('muteMember times out the member for 28 days with the reason', async () => {
  const target = mockMember(TARGET_ID) as MockMember

  await muteMember(target, 'spam')
  assert.deepEqual(target.timeoutCall, { duration: MUTE_DURATION_MS, reason: 'spam' })

  await muteMember(target, '')
  assert.deepEqual(target.timeoutCall, { duration: MUTE_DURATION_MS, reason: undefined })
})

test('validateMute fetches the bot member when it is not cached', async () => {
  const moderator = mockMember(MOD_ID, CAN_MUTE, 30)
  const target = mockMember(TARGET_ID, [], 25)
  const bot = mockMember(BOT_ID, [PermissionFlagsBits.Administrator], 20)
  const guild = mockGuild([moderator, target, bot])
  ;(guild.members as unknown as { me: unknown }).me = null
  assert.equal(await validateMute(guild, moderator, target), 'cannotMuteHigher')
})

test('validateMute rejects when the bot lacks the mute permission', async () => {
  const moderator = mockMember(MOD_ID, CAN_MUTE, 30)
  const target = mockMember(TARGET_ID, [], 1)
  const guild = mockGuild([moderator, target])
  const members = guild.members as unknown as { me: unknown; fetchMe: () => Promise<GuildMember> }
  members.me = null
  members.fetchMe = async () => mockMember(BOT_ID, [], 20)
  assert.equal(await validateMute(guild, moderator, target), 'noPermission')
})
