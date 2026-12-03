import { expect, mock, test } from 'claude-code/testing'

const CELL = {
  plugin: 'super-sonnet',
  component: 'BesidePrompt',
  props: { maxColumns: 20, floatRows: 14, floatColumns: 120, isWorking: true, view: {} },
} as const

const LEVELS = ['low', 'medium', 'high', 'xhigh', 'max'] as const

test('Clawd draws beside the prompt at every effort level', async ($, on) => {
  // The effort level the mod last saw, as the session's state holds it.
  let held = { value: 'low', version: 0 }
  on('state.get', () => ({ value: held }))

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

test('a terminal gets the name alone', async ($, on) => {
  on('state.get', () => ({ value: { value: 'high', version: 1 } }))
  const ui = await $.ui.mount({ ...CELL, surface: 'terminal' })

  expect((await ui.find({ type: 'Text' }))?.text).toBe('HIGH')
  await ui.unmount()
})

test('In a cloud session the sprite is drawn by the hooks module', async ($, on) => {
  mock.env(on, { CLAUDE_CODE_REMOTE: 'true' })
  const clock = mock.clock(on)
  let held = { value: 'low', version: 0 }
  on('state.get', () => ({ value: held }))

  const boxes: Record<string, number> = {}
  for (const level of LEVELS) {
    held = { value: level, version: held.version + 1 }
    const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })
    expect(await ui.find({ type: 'Client', key: 'clawd' })).toBeUndefined()
    const label = await ui.find({ type: 'Text' })
    expect(label?.text).toBe(level === 'xhigh' ? 'EXTRA' : level.toUpperCase())
    boxes[level] = (await ui.findAll({ type: 'Box' })).length
    await ui.unmount()
  }
  // Clawd is there at Low, and each form from High up adds hair and an aura.
  expect(boxes.low).toBeGreaterThan(20)
  expect(boxes.high).toBeGreaterThan(boxes.low ?? 0)
  expect(boxes.max).toBeGreaterThan(boxes.low ?? 0)
})

test('In a cloud session the hosted sprite animates', async ($, on) => {
  mock.env(on, { CLAUDE_CODE_REMOTE: 'true' })
  const clock = mock.clock(on)
  on('state.get', () => ({ value: { value: 'max', version: 1 } }))
  const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })
  const before = JSON.stringify(await ui.findAll({ type: 'Box' }))
  await clock.advance(1000)
  const after = JSON.stringify(await ui.findAll({ type: 'Box' }))
  expect(after).not.toBe(before)
  await ui.unmount()
})
