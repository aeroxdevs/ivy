import test from 'node:test'
import assert from 'node:assert/strict'
import { ChannelType, Collection, ComponentType, type Guild } from 'discord.js'
import { buildServerInfoContainer } from '@/utils/serverinfo'

function mockGuild() {
  const textChannel = { type: ChannelType.GuildText }
  const voiceChannel = { type: ChannelType.GuildVoice }
  const category = { type: ChannelType.GuildCategory }

  return {
    id: '1553010874850087024',
    name: 'Ivy Test Server',
    description: null,
    ownerId: '251128991589728266',
    memberCount: 25,
    createdTimestamp: Date.UTC(2026, 8, 25),
    vanityURLCode: 'ivy',
    iconURL: () => 'https://cdn.discordapp.com/icons/1/icon.png',
    bannerURL: () => 'https://cdn.discordapp.com/banners/1/banner.png',
    channels: {
      cache: new Collection([
        ['1', textChannel],
        ['2', voiceChannel],
        ['3', category]
      ])
    },
    roles: {
      cache: new Map([
        ['4', {}],
        ['5', {}]
      ])
    }
  } as unknown as Guild
}

type GeneralItem = {
  components: {
    components: { content: string }[]
    accessory: {
      type: number
      groups: { components: { label: string; style: number; url: string }[] }[]
    }
  }[]
  expanded?: boolean
}

test('serverinfo shows avatar beside name and description', () => {
  const json = buildServerInfoContainer(mockGuild(), 'en-US').toJSON()
  assert.equal(json.type, ComponentType.Container)

  const section = json.components.find((component) => component.type === ComponentType.Section)
  assert.ok(section)
  assert.deepEqual(
    (section.components as { content: string }[]).map((component) => component.content),
    ['## Ivy Test Server', '> A community with 25 members, 1 text channels, and 1 voice channels.']
  )
  assert.equal((section.accessory as { type: number }).type, ComponentType.Thumbnail)
})

test('serverinfo collapsibles use the expected markdown', () => {
  const json = buildServerInfoContainer(mockGuild(), 'en-US').toJSON()
  const collapsible = json.components.find(
    (component) => component.type === ComponentType.Collapsible
  )
  assert.ok(collapsible)

  const items = collapsible.items as {
    label: string
    expanded?: boolean
    components: { content?: string }[]
  }[]
  assert.deepEqual(
    items.map((item) => item.label),
    ['Information', 'General']
  )
  assert.equal(items[0].expanded, true)
  assert.notEqual(items[1].expanded, true)

  assert.equal(
    items[0].components[0].content,
    '> -# **Owner:** <@251128991589728266>\n> -# **25 members · 2 roles**\n> -# **Text Channels:** 1 · **Voice Channels:** 1'
  )

  const general = items[1] as unknown as GeneralItem
  assert.equal(
    general.components[0].components[0].content,
    `-# **Created** <t:${Math.floor(Date.UTC(2026, 8, 25) / 1000)}:D> · <t:${Math.floor(Date.UTC(2026, 8, 25) / 1000)}:R>\n-# **ID**: 1553010874850087024`
  )
})

test('serverinfo keeps overflow menu inside general and drops the trailing separator', () => {
  const json = buildServerInfoContainer(mockGuild(), 'en-US').toJSON()
  const topLevel = json.components
  assert.equal(topLevel[topLevel.length - 1].type, ComponentType.Collapsible)
  assert.equal(topLevel.filter((component) => component.type === ComponentType.Separator).length, 1)
  assert.equal(topLevel.filter((component) => component.type === ComponentType.ActionRow).length, 0)

  const collapsible = topLevel.find((component) => component.type === ComponentType.Collapsible)
  assert.ok(collapsible)
  const items = collapsible.items as unknown as GeneralItem[]
  const menu = items[1].components[0].accessory
  assert.equal(menu.type, ComponentType.OverflowMenu)

  const menuItems = menu.groups[0].components
  assert.deepEqual(
    menuItems.map((item) => [item.label, item.style, item.url]),
    [
      ['Icon', 3, 'https://cdn.discordapp.com/icons/1/icon.png'],
      ['Banner', 3, 'https://cdn.discordapp.com/banners/1/banner.png'],
      ['Server Link', 3, 'https://discord.com/invite/ivy']
    ]
  )
})

test('serverinfo handles missing description, icon and banner', () => {
  const guild = mockGuild()
  guild.description = null
  guild.iconURL = (() => null) as Guild['iconURL']
  guild.bannerURL = (() => null) as Guild['bannerURL']
  guild.vanityURLCode = null

  const json = buildServerInfoContainer(guild, 'en-US').toJSON()
  const texts = json.components.filter((component) => component.type === ComponentType.TextDisplay)
  assert.deepEqual(
    texts.map((component) => component.content),
    ['## Ivy Test Server', '> A community with 25 members, 1 text channels, and 1 voice channels.']
  )

  const collapsible = json.components.find(
    (component) => component.type === ComponentType.Collapsible
  )
  assert.ok(collapsible)
  const items = collapsible.items as unknown as GeneralItem[]
  const menuItems = items[1].components[0].accessory.groups[0].components
  assert.deepEqual(
    menuItems.map((item) => [item.label, item.url]),
    [
      ['Banner', 'https://discord.com/channels/1553010874850087024'],
      ['Server Link', 'https://discord.com/channels/1553010874850087024']
    ]
  )
})
