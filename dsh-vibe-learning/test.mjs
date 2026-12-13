import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const dir = dirname(fileURLToPath(import.meta.url))
const host = await import(pathToFileURL(join(dir, 'index.js')).href)
assert.equal(host.name, 'dsh-vibe-learning')
assert.equal(host.vibeLearningProjection.key, 'vibe-learning')

let state = host.vibeLearningProjection.init()
state = host.vibeLearningProjection.apply(state, { type: 'command/run', data: { commandId: 'a', name: 'vibe-learning', args: '' } })
state = host.vibeLearningProjection.apply(state, { type: 'command/done', data: { commandId: 'a', kind: 'success' } })
assert.equal(state.active, true)
assert.equal(host.vibeLearningProjection.wire.view(state).active, true)

const sections = []
const commands = []
await host.apply({
  sessionProjections: { register: async () => ({ stateOf: () => ({ active: true }) }) },
  systemPrompt: { section: (s) => sections.push(s) },
  commands: { register: (c) => commands.push(c) },
})
assert.equal(sections.length, 1)
assert.equal(sections[0].name, 'vibe-learning:output-style')
assert.match(sections[0].text({ agent: { session: {} } }), /ASCII|画/)
assert.equal(commands[0].name, 'vibe-learning')

let factory
globalThis.window = { __ModuleLoader__: { load: ({ id, factory: f }) => { assert.equal(id, 'dsh-vibe-learning'); factory = f } } }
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
assert.equal(slots[0].o.id, 'vibe-learning')
assert.equal(slots[0].c({ useProjection: () => ({ active: true }), t: (k) => k, turnOff: async () => null }).children[0].children[2], '/vibe-learning')
for (const locale of ['en', 'zh']) JSON.parse(readFileSync(join(dir, 'locale', `${locale}.json`), 'utf8'))
console.log('ok')
