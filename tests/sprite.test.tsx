import { expect, test } from 'claude-code/testing'

const CELL = {
  plugin: 'super-sonnet',
  component: 'BesidePrompt',
  props: { maxColumns: 20, floatRows: 14, floatColumns: 120, isWorking: true, view: {} },
} as const

const LEVELS = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra'] as const

test('Clawd draws beside the prompt at every effort level', async ($, on) => {
  // The effort level the mod last saw, as the session's state holds it.
  let held = { value: 'low', version: 0 }
  on('state.get', (_$, e) => ({ value: e.key === 'level' ? held : { value: false, version: 1 } }))

  for (const level of LEVELS) {
    held = { value: level, version: held.version + 1 }
    const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })

    expect(await ui.find({ type: 'Client', key: 'clawd' })).toBeDefined()
    // The effort's own name is the only label.
    const label = await ui.find({ type: 'Text', in: 'clawd' })
    expect(label?.text).toBe(level === 'xhigh' ? 'EXTRA' : level.toUpperCase())
    // Several seconds of animation, a turn of his head among them.
    await ui.advance(8000)
    expect(await ui.find({ type: 'Text', in: 'clawd' })).toBeDefined()
    await ui.unmount()
  }
})

test('a running workflow at Extra or Max turns Clawd Kioken', async ($, on) => {
  let held: { level: string; kioken: boolean } = { level: 'low', kioken: false }
  let version = 0
  on('state.get', (_$, e) => ({ value: { value: e.key === 'level' ? held.level : held.kioken, version } }))
  for (const [level, kioken, label] of [
    ['xhigh', true, 'ULTRA'],
    ['max', true, 'ULTRA'],
    ['high', true, 'HIGH'],
    ['xhigh', false, 'EXTRA'],
  ] as const) {
    held = { level, kioken }
    version += 1
    const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })
    expect((await ui.find({ type: 'Text', in: 'clawd' }))?.text).toBe(label)
    await ui.advance(3000)
    await ui.unmount()
  }
})

test('a terminal gets the name alone', async ($, on) => {
  on('state.get', (_$, e) => ({ value: { value: e.key === 'level' ? 'high' : false, version: 1 } }))
  const ui = await $.ui.mount({ ...CELL, surface: 'terminal' })

  expect((await ui.find({ type: 'Text' }))?.text).toBe('HIGH')
  await ui.unmount()
})
