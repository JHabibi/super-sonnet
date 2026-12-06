import { expect, mock, test } from 'claude-code/testing'

// The hook events a session raises, shaped as the engine raises them: only the
// fields these hooks read matter, the rest are filled in.
const TURN = { answer: '', durationMs: 1, isAborted: false, turnId: 't', reason: 'end_turn', text: '' }
const SPAWN = {
  tool_use_id: 'tu', prompt: 'look around', description: 'Explore', subagentType: 'Explore',
  provider: { plugin: 'engine', tier: 'core' }, parentModel: 'm', background: false, fork: false,
}
const START = { cwd: '/', surface: 'desktop', isInteractive: true, source: 'startup' }

// The session's state for this mod, held here so the test can read it.
let held: Record<string, { value: unknown; version: number }> = {}
const state = async (_$: unknown, key: string) => held[key]?.value

function engine(on: any, settings: Record<string, unknown> = {}, list: () => unknown[] = () => []) {
  held = {}
  on('state.get', (_$: any, e: any) => ({ value: held[e.key] ?? { value: undefined, version: 0 } }))
  on('state.set', (_$: any, e: any) => {
    const version = (held[e.key]?.version ?? 0) + 1
    held[e.key] = { value: e.value, version }
    return { value: { isSet: true, version } }
  })
  const clock = mock.clock(on)
  mock.env(on, {})
  on('settings.read', () => ({ value: settings }))
  on('agent.list', () => ({ value: list() }))
  on('session.start', (_$: any, e: any) => e)
  on('prompt.attachment', (_$: any, e: any) => ({ text: e.text }))
  on('turn.complete', (_$: any, e: any) => ({ text: e.answer }))
  on('turn.start', (_$: any, e: any) => e)
  on('agent.report', (_$: any, e: any) => ({ text: e.text ?? '' }))
  return clock
}

test('the ultracode setting turns Clawd Kioken, at any effort', async ($, on) => {
  engine(on, { ultracode: true, effortLevel: 'medium' })
  await ($ as any).session.start(START)
  expect(await state($, 'kioken')).toBe(true)
})

test("the engine's ultracode reminders switch Kioken on and off", async ($, on) => {
  const clock = engine(on)
  await ($ as any).session.start(START)
  expect(await state($, 'kioken')).toBeFalsy()
  await ($ as any).prompt.attachment({ type: 'ultra_effort_enter', text: 'Ultracode is on', origin: { kind: 'engine' } })
  expect(await state($, 'kioken')).toBe(true)
  // A subagent's copy of the reminder changes nothing.
  await ($ as any).prompt.attachment({ type: 'ultra_effort_exit', text: 'Ultracode is off', origin: { kind: 'engine' }, agentId: 'a9' })
  await clock.advance(1500)
  expect(await state($, 'kioken')).toBe(true)
  await ($ as any).prompt.attachment({ type: 'ultra_effort_exit', text: 'Ultracode is off', origin: { kind: 'engine' } })
  expect(await state($, 'kioken')).toBe(false)
})

test('the ultracode keyword holds Kioken for its turn and its workflow', async ($, on) => {
  const clock = engine(on)
  await ($ as any).session.start(START)
  await ($ as any).prompt.attachment({ type: 'workflow_keyword_request', text: 'ultracode', origin: { kind: 'engine' } })
  expect(await state($, 'kioken')).toBe(true)
  await ($ as any).turn.complete(TURN)
  // Its workflow's grace runs out 45 seconds later.
  await clock.advance(46_000)
  expect(await state($, 'kioken')).toBe(false)
})

test('a subagent buds out on spawn and goes home when its run ends', async ($, on) => {
  const clock = engine(on)
  let next = 0
  on('agent.spawn', () => ({ model: 'm', agentId: `a${++next}` }))
  await ($ as any).session.start(START)
  await ($ as any).agent.spawn(SPAWN)
  await ($ as any).agent.spawn(SPAWN)
  expect(await state($, 'agents')).toEqual(['a1', 'a2'])
  expect(await state($, 'wide')).toBe(true)

  await ($ as any).turn.complete({ ...TURN, agentId: 'a1' })
  expect(await state($, 'agents')).toEqual(['a2'])
  // A resumed subagent picks up again: back out it comes.
  await ($ as any).turn.start({ turnId: 't2', agentId: 'a1', prompt: '', origin: 'agent' })
  expect(await state($, 'agents')).toEqual(['a2', 'a1'])
  await ($ as any).agent.report({ agentId: 'a2', subagentType: 'Explore', provider: SPAWN.provider, status: 'completed', text: 'done' })
  await ($ as any).turn.complete({ ...TURN, agentId: 'a1' })
  expect(await state($, 'agents')).toEqual([])
  // The box stays wide while the last one runs home, then narrows.
  expect(await state($, 'wide')).toBe(true)
  await clock.advance(8000)
  expect(await state($, 'wide')).toBe(false)
})

test('an agent the list shows as finished is let go', async ($, on) => {
  let status = 'running'
  const clock = engine(on, {}, () => [{ id: 'x1', description: 'd', type: 'Explore', status }])
  on('agent.spawn', () => ({ model: 'm', agentId: 'x1' }))
  await ($ as any).session.start(START)
  await ($ as any).agent.spawn(SPAWN)
  await clock.advance(1500)
  expect(await state($, 'agents')).toEqual(['x1'])
  status = 'completed'
  await clock.advance(1500)
  expect(await state($, 'agents')).toEqual([])
})
