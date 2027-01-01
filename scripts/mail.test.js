import test from 'node:test'
import assert from 'node:assert/strict'
import { accessSync, readFileSync, readdirSync } from 'node:fs'
import { filterMail, messages } from '../src/data/mail.js'

test('every portfolio item has a distinct route and all attachments exist', () => {
  assert.equal(new Set(messages.map(item => item.id)).size, messages.length)
  for (const item of messages) {
    if (item.attachment) accessSync(new URL('../public' + item.attachment, import.meta.url))
  }
  for (const id of ['sap-migration', 'dental-clinic', 'real-estate', 'object-tracking', 'about']) {
    assert.ok(messages.some(item => item.id === id))
  }
})

test('search matches across titles, tools, and labels', () => {
  assert.deepEqual(filterMail('inbox', 'DENTALCARE mysql', []).map(m => m.id), ['dental-clinic'])
  assert.equal(filterMail('inbox', 'web development', []).length >= 3, true)
  assert.equal(filterMail('inbox', 'unmatched-query', []).length, 0)
})

test('folders, labels, and stars select the right messages', () => {
  assert.equal(filterMail('projects', '', []).length, 6)
  assert.deepEqual(filterMail('ai', '', []).map(m => m.id), ['ai-gateway', 'object-tracking'])
  assert.deepEqual(filterMail('starred', '', ['note-2']).map(m => m.id), ['note-2'])
})

test('résumé access goes through Drive without publishing a PDF', () => {
  const { destination } = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url))).redirects[0]
  assert.equal(new URL(destination).hostname, 'drive.google.com')
  assert.equal(messages.find(item => item.id === 'about').attachment, undefined)
  assert.ok(readFileSync(new URL('../README.md', import.meta.url), 'utf8').includes(destination))
  assert.ok(!readdirSync(new URL('../public/', import.meta.url), { recursive: true }).some(name => /resume.*\.pdf$/i.test(name)))
})
