import test from 'node:test'
import assert from 'node:assert/strict'
import { ComponentType } from 'discord.js'
import { HELP_CATEGORIES, buildHelpCategoryContainer, buildHelpHomeContainer } from '@/utils/help'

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
