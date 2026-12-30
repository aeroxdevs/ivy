import test from 'node:test'
import assert from 'node:assert/strict'
import {
  Collection,
  ComponentType,
  type Client,
  type Guild,
  type GuildMember,
  type User
} from 'discord.js'
import { buildUserInfoContainer } from '@/utils/userinfo'
import { resolveUser, type UserInfoTarget } from '@/services/userinfo'

const CREATED = Date.UTC(2024, 0, 1)
const GUILD_ID = '1553010874850087024'
const USER_ID = '251128991589728266'
const MESSAGE_URL = `https://discord.com/channels/${GUILD_ID}/333/444`

function mockUser(overrides: Record<string, unknown> = {}) {
  return {
    id: USER_ID,
    username: 'ayliee',
    globalName: 'Ayle Global',
    displayName: 'Ayle Global',
    createdTimestamp: CREATED,
    hexAccentColor: '#0a0a0a',
    displayAvatarURL: () => 'https://cdn.discordapp.com/avatars/1/avatar.png',
    bannerURL: () => 'https://cdn.discordapp.com/banners/1/banner.png',
    ...overrides
  } as unknown as User
}

function mockMember(overrides: Record<string, unknown> = {}) {
  const { user: userOverrides, guild: guildOverrides, ...memberOverrides } = overrides
  const guild = {
    id: GUILD_ID,
    name: 'Ivy Test Server',
    ...(guildOverrides as object)
  }
  const user = mockUser(userOverrides as Record<string, unknown>)
  const member = {
    user,
    guild,
    displayName: 'Ayle',
    premiumSince: new Date(Date.UTC(2026, 6, 1)),
    joinedTimestamp: Date.UTC(2026, 5, 1),
    presence: { status: 'dnd' },
    roles: { highest: { id: '999' } },
    ...memberOverrides
  }
  return member as unknown as GuildMember
}

function target(overrides: Partial<UserInfoTarget> = {}): UserInfoTarget {
  const member = 'member' in overrides ? (overrides.member ?? null) : mockMember()
  return {
    user: overrides.user ?? member?.user ?? mockUser(),
    member,
    lastMessageUrl: 'lastMessageUrl' in overrides ? (overrides.lastMessageUrl ?? null) : MESSAGE_URL
  }
}

type Item = {
  label: string
  expanded?: boolean
  components: {
    content?: string
    components?: { content: string }[]
    accessory?: {
      type: number
      groups: { components: { label: string; style: number; url: string }[] }[]
    }
  }[]
}

function itemsOf(json: ReturnType<ReturnType<typeof buildUserInfoContainer>['toJSON']>): Item[] {
  const collapsible = json.components.find(
    (component) => component.type === ComponentType.Collapsible
  )
  assert.ok(collapsible)
  return collapsible.items as Item[]
}

test('userinfo shows linked nickname, username and last seen message link', () => {
  const json = buildUserInfoContainer(target(), 'en-US').toJSON()
  assert.equal(json.type, ComponentType.Container)

  const section = json.components.find((component) => component.type === ComponentType.Section)
  assert.ok(section)
  assert.deepEqual(
    (section.components as { content: string }[]).map((component) => component.content),
    [
      `## [Ayle](https://discord.com/users/${USER_ID}) (@ayliee)`,
      `> Last seen at [This Message](${MESSAGE_URL})`
    ]
  )
  assert.equal((section.accessory as { type: number }).type, ComponentType.Thumbnail)
})

test('userinfo shows no description line without a last message or member', () => {
  const json = buildUserInfoContainer(
    target({ member: mockMember({ user: { hexAccentColor: null } }), lastMessageUrl: null }),
    'en-US'
  ).toJSON()
  const section = json.components.find((component) => component.type === ComponentType.Section)
  assert.ok(section)
  assert.deepEqual(
    (section.components as { content: string }[]).map((component) => component.content),
    [`## [Ayle](https://discord.com/users/${USER_ID}) (@ayliee)`]
  )
})

test('userinfo shows not in guild instead of last seen for a non-member', () => {
  const user = mockUser()
  const json = buildUserInfoContainer(
    target({ user, member: null, lastMessageUrl: MESSAGE_URL }),
    'en-US'
  ).toJSON()
  const section = json.components.find((component) => component.type === ComponentType.Section)
  assert.ok(section)
  assert.deepEqual(
    (section.components as { content: string }[]).map((component) => component.content),
    [
      `## [Ayle Global](https://discord.com/users/${USER_ID}) (@ayliee)`,
      '> -# **This User is not in the Guild**.'
    ]
  )
})

test('userinfo escapes nickname brackets', () => {
  const json = buildUserInfoContainer(
    target({ member: mockMember({ displayName: '[Ayle]' }) }),
    'en-US'
  ).toJSON()
  const section = json.components.find((component) => component.type === ComponentType.Section)
  assert.ok(section)
  assert.equal(
    (section.components as { content: string }[])[0].content,
    `## [\\[Ayle\\]](https://discord.com/users/${USER_ID}) (@ayliee)`
  )
})

test('userinfo shows highest role, boosting and joined date', () => {
  const json = buildUserInfoContainer(target(), 'en-US').toJSON()
  const items = itemsOf(json)

  assert.deepEqual(
    items.map((item) => item.label),
    ['Information', 'General']
  )
  assert.equal(items[0].expanded, false)
  assert.equal(items[1].expanded, true)
  assert.equal(
    items[0].components[0].content,
    `> -# **Highest Role:** <@&999>\n> -# **Boosting:** Since <t:${Math.floor(Date.UTC(2026, 6, 1) / 1000)}:R>\n> -# **Joined** <t:${Math.floor(Date.UTC(2026, 5, 1) / 1000)}:R>`
  )
})

test('userinfo puts overflow menu inside general and drops trailing separator', () => {
  const json = buildUserInfoContainer(target(), 'en-US').toJSON()
  const topLevel = json.components
  assert.equal(topLevel[topLevel.length - 1].type, ComponentType.Collapsible)
  assert.equal(topLevel.filter((component) => component.type === ComponentType.Separator).length, 1)
  assert.equal(topLevel.filter((component) => component.type === ComponentType.ActionRow).length, 0)

  const items = itemsOf(json)
  assert.equal(
    items[1].components[0].components?.[0].content,
    `-# **Account Created** <t:${Math.floor(CREATED / 1000)}:D> · <t:${Math.floor(CREATED / 1000)}:R>\n-# **ID**: ${USER_ID}`
  )

  const menu = items[1].components[0].accessory
  assert.equal(menu?.type, ComponentType.OverflowMenu)
  assert.deepEqual(
    menu?.groups[0].components.map((item) => [item.label, item.style, item.url]),
    [
      ['Avatar', 3, 'https://cdn.discordapp.com/avatars/1/avatar.png'],
      ['Banner', 3, 'https://cdn.discordapp.com/banners/1/banner.png'],
      ['Profile Link', 3, `https://discord.com/users/${USER_ID}`]
    ]
  )
})

test('userinfo shows none for a user outside the server and missing accent', () => {
  const user = mockUser({ hexAccentColor: null, bannerURL: () => null })
  const json = buildUserInfoContainer(
    target({ user, member: null, lastMessageUrl: null }),
    'en-US'
  ).toJSON()
  const items = itemsOf(json)
  assert.equal(
    items[0].components[0].content,
    '> -# **Highest Role:** None\n> -# **Boosting:** None\n> -# **Joined** None'
  )

  const menuItems = items[1].components[0].accessory?.groups[0].components ?? []
  assert.deepEqual(
    menuItems.map((item) => [item.label, item.url]),
    [
      ['Avatar', 'https://cdn.discordapp.com/avatars/1/avatar.png'],
      ['Banner', 'https://cdn.discordapp.com/avatars/1/avatar.png'],
      ['Profile Link', `https://discord.com/users/${USER_ID}`]
    ]
  )
})

test('userinfo handles missing banner, presence, boost and role', () => {
  const member = mockMember({
    user: { bannerURL: () => null },
    premiumSince: null,
    joinedTimestamp: null,
    roles: { highest: { id: GUILD_ID } }
  })
  const json = buildUserInfoContainer(target({ member }), 'en-US').toJSON()
  const items = itemsOf(json)
  assert.equal(
    items[0].components[0].content,
    '> -# **Highest Role:** None\n> -# **Boosting:** None\n> -# **Joined** None'
  )

  const menuItems = items[1].components[0].accessory?.groups[0].components ?? []
  assert.equal(menuItems[1].url, 'https://cdn.discordapp.com/avatars/1/avatar.png')
})

function mockGuild(members: GuildMember[] = []) {
  const cache = {
    get: (id: string) => members.find((member) => member.user.id === id),
    find: (predicate: (member: GuildMember) => boolean) => members.find(predicate)
  }
  const guild = {
    id: GUILD_ID,
    members: {
      cache,
      fetch: async (id: string) => {
        const member = cache.get(id)
        if (!member) throw new Error('Unknown Member')
        return member
      },
      search: async ({ query }: { query: string }) => {
        const found = members.filter(
          (member) => member.user.username.includes(query) || member.displayName.includes(query)
        )
        return new Collection(found.map((member) => [member.user.id, member]))
      }
    }
  }
  return guild as unknown as Guild
}

function mockClient(users: User[] = [], fetched: User[] = []) {
  return {
    users: {
      cache: { find: (predicate: (user: User) => boolean) => users.find(predicate) },
      fetch: async (id: string) => {
        const user = fetched.find((candidate) => candidate.id === id)
        if (!user) throw new Error('Unknown User')
        return user
      }
    }
  } as unknown as Client
}

test('resolveUser finds any Discord user by mention or id', async () => {
  const user = mockUser()
  const client = mockClient([], [user])
  const guild = mockGuild()

  for (const query of [`<@${USER_ID}>`, `<@!${USER_ID}>`, USER_ID]) {
    const resolved = await resolveUser(client, guild, query)
    assert.equal(resolved?.user, user)
    assert.equal(resolved?.member, null)
  }
})

test('resolveUser finds a server member by username or nickname', async () => {
  const member = mockMember()
  const resolved = await resolveUser(mockClient(), mockGuild([member]), '@ayliee')
  assert.equal(resolved?.user, member.user)
  assert.equal(resolved?.member, member)

  const byNickname = await resolveUser(mockClient(), mockGuild([member]), 'Ayle')
  assert.equal(byNickname?.member, member)
})

test('resolveUser finds a user from the bot cache outside the server', async () => {
  const user = mockUser()
  const resolved = await resolveUser(mockClient([user]), mockGuild(), 'ayliee')
  assert.equal(resolved?.user, user)
  assert.equal(resolved?.member, null)
})

test('resolveUser returns null for an unknown user or empty query', async () => {
  const client = mockClient([], [mockUser()])
  const guild = mockGuild()

  assert.equal(await resolveUser(client, guild, '999999999999999999'), null)
  assert.equal(await resolveUser(client, guild, 'nobody'), null)
  assert.equal(await resolveUser(client, guild, '   '), null)
})

test('resolveUser returns the user object for the command author', async () => {
  const user = mockUser()
  const resolved = await resolveUser(mockClient(), mockGuild(), user)
  assert.equal(resolved?.user, user)
  assert.equal(resolved?.member, null)
})
