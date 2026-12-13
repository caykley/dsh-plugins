/**
 * dsh-vibe-learning — host half.
 *
 * `/i-have-adhd` toggles vibe-learning explain-by-drawing style for one session. The
 * command logs `command/run` and `command/done`; a projection folds those two
 * events into `{ active }`. The mode is therefore derived from the session log
 * and survives resume/fork/reload without plugin-owned state or a new event
 * type. While active, one system-prompt section carries the ruleset.
 */
import { readFileSync } from 'node:fs'

export const name = 'dsh-vibe-learning'
export const inject = ['commands', 'systemPrompt', 'sessionProjections']

const COMMAND_NAME = 'vibe-learning'
const SECTION_NAME = 'vibe-learning:output-style'
const SECTION_ORDER = 560
const RULES = readFileSync(new URL('./vibe-learning.md', import.meta.url), 'utf8')

const passthrough = { parse: (value) => value }
const VIEW_ON = Object.freeze({ active: true })
const VIEW_OFF = Object.freeze({ active: false })
const viewOf = (state) => (state.active === true ? VIEW_ON : VIEW_OFF)

export const vibeLearningProjection = {
  key: COMMAND_NAME,
  stateVersion: 1,
  stateSchema: passthrough,
  init: () => ({ active: false, running: null }),
  apply: (state, event) => {
    const data = event.data
    if (data === null || typeof data !== 'object') return state
    if (event.type === 'command/run' && data.name === COMMAND_NAME) {
      const args = typeof data.args === 'string' ? data.args : ''
      return { active: state.active, running: { commandId: data.commandId, wanted: args.trim() !== 'off' } }
    }
    if (event.type === 'command/done' && state.running !== null && data.commandId === state.running.commandId) {
      return { active: data.kind === 'success' ? state.running.wanted : state.active, running: null }
    }
    return state
  },
  wire: { viewSchema: passthrough, view: viewOf },
}

export async function apply(ctx) {
  const handle = await ctx.sessionProjections.register(vibeLearningProjection)
  const isActive = (session) => {
    try {
      return handle.stateOf(session).active === true
    } catch {
      return false
    }
  }

  ctx.systemPrompt.section({
    name: SECTION_NAME,
    order: SECTION_ORDER,
    text: (context) => {
      const agent = context.agent
      if (agent === undefined) return ''
      return isActive(agent.session) ? RULES : ''
    },
  })

  ctx.commands.register({
    name: COMMAND_NAME,
    description: 'Keep vibe-learning explain-by-drawing style on until you turn it off',
    handler: ({ rawInput }) => {
      const argument = rawInput.trim()
      if (argument === '') return { kind: 'success', text: '/vibe-learning on. Delete the composer chip or run /vibe-learning off to stop.' }
      if (argument === 'off') return { kind: 'success', text: '/vibe-learning off.' }
      return { kind: 'error', text: 'Usage: /vibe-learning or /vibe-learning off' }
    },
  })
}
