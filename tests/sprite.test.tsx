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

test('In a cloud session Clawd is drawn in text, with hair from High up', async ($, on) => {
  mock.env(on, { CLAUDE_CODE_REMOTE: 'true' })
  let held = { value: 'low', version: 0 }
  on('state.get', () => ({ value: held }))

  for (const level of LEVELS) {
    held = { value: level, version: held.version + 1 }
    const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })
    expect(await ui.find({ type: 'Client', key: 'clawd' })).toBeUndefined()
    const texts = await ui.findAll({ type: 'Text' })
    expect(texts[0]?.text).toBe(level === 'xhigh' ? 'EXTRA' : level.toUpperCase())
    // Half-block pixels make up Clawd's body.
    expect(texts.some(t => /[▀▄]/.test(t.text ?? ''))).toBe(true)
    await ui.unmount()
  }
})
