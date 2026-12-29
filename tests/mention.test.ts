import test from 'node:test'
import assert from 'node:assert/strict'
import { isBotMention } from '@/utils/mention'

test('prefix mention only reacts to a ping in the message text', () => {
  assert.equal(isBotMention('<@123456789012345678> hello', '123456789012345678'), true)
  assert.equal(isBotMention('<@!123456789012345678> hello', '123456789012345678'), true)
  assert.equal(isBotMention('hello', '123456789012345678'), false)
  assert.equal(isBotMention('*prefix', '123456789012345678'), false)
})
