import { expect, test } from 'claude-code/testing'

import { PIXI_BOXES } from '../hooks/pixi-boxes'

const CELL = {
  plugin: 'super-sonnet',
  component: 'BesidePrompt',
  props: { maxColumns: 20, floatRows: 14, floatColumns: 120, isWorking: true, view: {} },
} as const

// The placement that floats Clawd on the prompt bar in boxes.
const BAR = { options: { placement: 'prompt bar' } }
const LEVELS = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra'] as const

test('Clawd draws beside the prompt at every effort level', BAR, async ($, on) => {
  // The effort level the mod last saw, as the session's state holds it.
  let held = { value: 'low', version: 0 }
  on('state.get', (_$, e) => ({ value: e.key === 'level' ? held : { value: e.key === 'agents' ? [] : false, version: 1 } }))

  for (const level of LEVELS) {
    held = { value: level, version: held.version + 1 }
    const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })

    expect(await ui.find({ type: 'Client', key: 'clawd' })).toBeDefined()
    // Clawd alone: no effort label.
    expect(await ui.find({ type: 'Text', in: 'clawd' })).toBeUndefined()
    // Several seconds of animation, a turn of his head among them.
    await ui.advance(8000)
    // Every form past Low wears its Pixi.js aura, cut into squares.
    const boxes = await ui.findAll({ type: 'Box', in: 'clawd' })
    if (level !== 'low') expect(boxes.length).toBeGreaterThan(200)
    expect(boxes.length).toBeLessThan(700)
    await ui.unmount()
  }
})

test('ultracode turns Clawd Kioken at any effort', BAR, async ($, on) => {
  let held: { level: string; kioken: boolean } = { level: 'low', kioken: false }
  let version = 0
  on('state.get', (_$, e) => ({ value: { value: e.key === 'level' ? held.level : e.key === 'kioken' ? held.kioken : e.key === 'agents' ? [] : false, version } }))
  for (const [level, kioken, form] of [
    ['xhigh', true, 'ultra'],
    ['max', true, 'ultra'],
    ['medium', true, 'ultra'],
    ['xhigh', false, 'xhigh'],
  ] as const) {
    held = { level, kioken }
    version += 1
    const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })
    await ui.advance(3000)
    // The aura is the form's own: its palette's colours fill the squares.
    const palette = new Set(PIXI_BOXES[`behind.${form}`]?.colors)
    const fills = (await ui.findAll({ type: 'Box', in: 'clawd' })).map((b: any) => String(b.props.backgroundColor ?? '').slice(0, 7))
    expect(fills.filter(c => palette.has(c)).length).toBeGreaterThan(100)
    await ui.unmount()
  }
})

test('subagents bud out beside Clawd in a wider box', BAR, async ($, on) => {
  const agents = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i']
  const value: Record<string, unknown> = { level: 'ultra', kioken: true, agents, wide: true }
  on('state.get', (_$, e) => ({ value: { value: value[e.key] ?? false, version: 1 } }))
  const ui = await $.ui.mount({ ...CELL, surface: 'desktop' })
  // Long enough for all six buds to land; the other three wait their turn.
  await ui.advance(6000)
  const texts = await ui.findAll({ type: 'Text', in: 'clawd' })
  expect(texts.map(t => t.text)).toEqual(['+3'])
  await ui.unmount()
})

test('a terminal gets the name alone', BAR, async ($, on) => {
  on('state.get', (_$, e) => ({ value: { value: e.key === 'level' ? 'high' : e.key === 'agents' ? [] : false, version: 1 } }))
  const ui = await $.ui.mount({ ...CELL, surface: 'terminal' })

  expect((await ui.find({ type: 'Text' }))?.text).toBe('HIGH')
  await ui.unmount()
})

test('on desktop Clawd floats on the prompt bar, and the band stays empty', BAR, async ($, on) => {
  on('state.get', (_$, e) => ({ value: { value: e.key === 'level' ? 'high' : e.key === 'agents' ? [] : false, version: 1 } }))
  const cell = await $.ui.mount({ ...CELL, surface: 'desktop' })
  // A floating Box with nothing behind it, where the band's grey plate is.
  const float = (await cell.findAll({ type: 'Box' })).find(b => b.props.anchor === 'above')
  expect(float?.props.backgroundColor).toBeUndefined()
  expect(float?.props.borderStyle).toBeUndefined()
  await cell.unmount()
  const band = await $.ui.mount({
    plugin: 'super-sonnet',
    component: 'AbovePrompt',
    surface: 'desktop',
    props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 12, bodyColumns: 80, scroll: { offset: 0, bodyRows: 11 }, view: {} },
  })
  expect(await band.findAll({ type: 'Svg' })).toEqual([])
  await band.unmount()
})
