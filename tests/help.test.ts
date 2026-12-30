import test from 'node:test'
import assert from 'node:assert/strict'
import { ComponentType } from 'discord.js'
import {
  HELP_CATEGORIES,
  buildCommandHelpContainer,
  buildHelpCategoryContainer,
  buildHelpHomeContainer
} from '@/utils/help'

type MenuOption = { label: string; value: string; default?: boolean }
type Row = { components: ({ options: MenuOption[] } | { label: string })[] }

function menuOptions(components: { type: number }[]): MenuOption[] {
  const rows = components.filter(
    (component) => component.type === ComponentType.ActionRow
  ) as unknown as Row[]
  const menu = rows.find((row) => 'options' in row.components[0])
  assert.ok(menu)
  return (menu.components[0] as { options: MenuOption[] }).options
}

test('help lists the moderation category with the mute command', () => {
  assert.equal(HELP_CATEGORIES.moderation.labelKey, 'help.category.moderation')
  assert.deepEqual(HELP_CATEGORIES.moderation.commands, ['mute'])
})

test('help category view shows the moderation heading, commands and menu option', () => {
  const json = buildHelpCategoryContainer('moderation', 'en-US').toJSON()
  const texts = json.components
    .filter((component) => component.type === ComponentType.TextDisplay)
    .map((component) => (component as { content: string }).content)

  assert.deepEqual(texts, ['### Moderation', '`mute`'])

  const option = menuOptions(json.components).find((item) => item.value === 'moderation')
  assert.ok(option)
  assert.equal(option.label, 'Moderation')
  assert.equal(option.default, true)
})

test('help home menu includes the moderation category', () => {
  const json = buildHelpHomeContainer('en-US', false).toJSON()
  const option = menuOptions(json.components).find((item) => item.value === 'moderation')
  assert.ok(option)
  assert.equal(option.label, 'Moderation')
  assert.equal(option.default, false)
})

test('command help container shows collapsible mute details', () => {
  const json = buildCommandHelpContainer('en-US', {
    name: 'mute',
    description: 'Restrict a user from speaking for a duration with an optional reason text.',
    aliases: ['mute'],
    permissions: 'Moderate Members',
    syntax: 'mute <@user> [reason]'
  }).toJSON()

  const collapsible = json.components.find(
    (component) => component.type === ComponentType.Collapsible
  ) as { items: { label: string; description?: string; components: { content?: string }[] }[] }
  assert.ok(collapsible)

  const item = collapsible.items[0]
  assert.equal(item.label, 'Command: mute')
  assert.equal(item.description, 'Expand to reveal additional content.')
  assert.deepEqual(item.components.map((component) => component.content).filter(Boolean), [
    '> Restrict a user from speaking for a duration with an optional reason text.',
    '**Aliases:** `mute`',
    '**Permissions:** Moderate Members'
  ])

  const syntax = json.components[json.components.length - 1] as { content: string }
  assert.equal(syntax.content, '```\nSyntax: mute <@user> [reason]\n```')
})
