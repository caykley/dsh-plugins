import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const dir = dirname(fileURLToPath(import.meta.url))
const host = await import(pathToFileURL(join(dir, 'index.js')).href)
assert.equal(host.name, 'dsh-i-have-adhd')
assert.equal(host.adhdProjection.key, 'i-have-adhd')

let state = host.adhdProjection.init()
state = host.adhdProjection.apply(state, { type: 'command/run', data: { commandId: 'a', name: 'i-have-adhd', args: '' } })
state = host.adhdProjection.apply(state, { type: 'command/done', data: { commandId: 'a', kind: 'success' } })
assert.equal(state.active, true)
assert.equal(host.adhdProjection.wire.view(state).active, true)

const sections = []
const commands = []
await host.apply({
  sessionProjections: { register: async () => ({ stateOf: () => ({ active: true }) }) },
  systemPrompt: { section: (s) => sections.push(s) },
  commands: { register: (c) => commands.push(c) },
})
assert.equal(sections.length, 1)
assert.equal(sections[0].name, 'adhd:output-style')
assert.match(sections[0].text({ agent: { session: {} } }), /Lead with the next action/)
assert.equal(commands[0].name, 'i-have-adhd')

let factory
globalThis.window = { __ModuleLoader__: { load: ({ id, factory: f }) => { assert.equal(id, 'dsh-i-have-adhd'); factory = f } } }
globalThis.document = undefined
const React = { createElement: (type, props, ...children) => ({ type, props, children }), useState: (v) => [v, () => {}], useEffect: () => {}, useRef: (v) => ({ current: v }) }
await import(pathToFileURL(join(dir, 'client.js')).href)
const body = factory((request) => (request === 'react' ? React : (() => { throw new Error(request) })()))
const slots = []
body.apply({
  effect: () => {},
  locale: { register: () => {}, bind: () => (k) => k },
  slots: { inject: (_, install) => install(), register: (o, c) => slots.push({ o, c }) },
  remote: { commands: { execute: async () => ({ ok: true, value: {} }) } },
})
assert.equal(slots.length, 1)
assert.equal(slots[0].o.id, 'i-have-adhd')
assert.equal(slots[0].c({ useProjection: () => ({ active: true }), t: (k) => k, turnOff: async () => null }).children[0].children[2], '/i-have-adhd')
for (const locale of ['en', 'zh']) JSON.parse(readFileSync(join(dir, 'locale', `${locale}.json`), 'utf8'))
console.log('ok')
