import { expect, mock, test } from 'claude-code/testing'

// The band above the message box, where the desktop app shows Clawd.
const BAND = {
  plugin: 'super-sonnet',
  component: 'AbovePrompt',
  props: { hasSurvey: false, isCollapsed: false, isWorking: true, maxRows: 12, bodyColumns: 80, scroll: { offset: 0, bodyRows: 11 }, view: {} },
} as const
const CELL = {
  plugin: 'super-sonnet',
  component: 'BesidePrompt',
  props: { maxColumns: 20, floatRows: 14, floatColumns: 120, isWorking: true, view: {} },
} as const
const LEVELS = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra'] as const
const SVG_MAX = 131072 // the most an Svg's source may hold

function held(on: any, value: Record<string, unknown>) {
  mock.clock(on)
  on('state.get', (_$: any, e: any) => ({ value: { value: value[e.key] ?? false, version: 1 } }))
}
// The stacked Svgs, by what each holds: the aura, Clawd's own, the effects.
async function sources(ui: any) {
  const all: string[] = (await ui.findAll({ type: 'Svg' })).map((s: any) => s.props.source as string)
  const find = (id: string) => all.find(s => s.includes(`id="${id}`))
  return { all, aura: find('spixi_behind_'), main: find('sbody_') ?? '', fx: find('sfx_') }
}

test('Clawd plays above the prompt at every effort level', async ($, on) => {
  const value: Record<string, unknown> = { agents: [] }
  held(on, value)
  for (const level of LEVELS) {
    value.level = level
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
    const { all, main, fx } = await sources(ui)
    // His form's frames, its Pixi.js aura, and the effort's name at his feet.
    expect(main).toContain(`href="#sbody_${level}"`)
    // (Just after a change the old form's aura fades out in a layer of its own.)
    if (level !== 'low') expect(all.some(s => s.includes(`href="#spixi_behind_${level}"`))).toBe(true)
    for (const s of all) expect(s.length).toBeLessThan(SVG_MAX)
    // Clawd alone: no effort label in the picture.
    expect(main).not.toContain('</text>')
    expect(main.length).toBeLessThan(SVG_MAX)
    expect(fx).toBeUndefined()
    // The row and a layer behind the pictures paint the page's colour over
    // the app's grey plate: past its sides, and two rows past its top and bottom.
    const boxes: any[] = await ui.findAll({ type: 'Box' })
    const row = boxes[0]
    expect(row?.props.backgroundColor).toBe('surface-0')
    expect(row?.props.marginX).toBeLessThan(0)
    const layer = boxes.find(b => b.props.position === 'absolute' && b.props.top < 0)
    expect(layer?.props.backgroundColor).toBe('surface-0')
    expect(layer?.props.bottom).toBeLessThan(0)
    // Every picture is in an absolute box after that layer, so it paints over
    // it, dropped into the plate's bottom padding so Clawd stands on the bar.
    expect(boxes.filter(b => b.props.position === 'absolute' && b.props.top > 0).length).toBe(all.length - 1)
    const shown = all.filter(s => s.includes('<image'))
    expect(shown.length).toBe(all.length - 1)
    await ui.unmount()
  }
})

test('ultracode turns Clawd Kioken at any effort', async ($, on) => {
  const value: Record<string, unknown> = { agents: [] }
  held(on, value)
  for (const [level, kioken, form] of [
    ['xhigh', true, 'ultra'],
    ['medium', true, 'ultra'],
    ['xhigh', false, 'xhigh'],
  ] as const) {
    Object.assign(value, { level, kioken })
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
    const { main } = await sources(ui)
    expect(main).toContain(`href="#sbody_${form}"`)
    if (kioken) expect(main).toContain('href="#sbody_ultra_tint"')
    await ui.unmount()
  }
})

test('subagents bud out with a puff of smoke, and the rest are counted', async ($, on) => {
  const value: Record<string, unknown> = { level: 'ultra', kioken: true, agents: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'], wide: true }
  held(on, value)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  const { main, fx = '' } = await sources(ui)
  // Six buds, each a little Clawd; three more agents as "+3".
  expect(main.split('href="#sbody_low"').length - 1).toBe(6)
  expect(main).toContain('>+3</text>')
  // The pixelfx poof, once for each bud as it swells out.
  expect(fx.split('href="#sfx_poof"').length - 1).toBe(6)
  expect(main.length).toBeLessThan(SVG_MAX)
  expect(fx.length).toBeLessThan(SVG_MAX)
  await ui.unmount()
})

test('a bud that finishes jumps back into Clawd and fades in', async ($, on) => {
  const value: Record<string, unknown> = { level: 'high', agents: ['a'], wide: true }
  held(on, value)
  let ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.unmount()
  value.agents = []
  ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  const { main } = await sources(ui)
  expect(main).toContain('href="#sbody_low"')
  // It fades into him, and he swallows softly; no flips or sparks.
  expect(main).toContain('attributeName="opacity" values="1;0"')
  expect(main).toContain('type="scale" values="1 1;1.07 0.93')
  expect(main).not.toContain('type="rotate"')
  await ui.unmount()
})

test('a terminal gets the name alone', async ($, on) => {
  held(on, { level: 'high', agents: [] })
  const ui = await $.ui.mount({ ...CELL, surface: 'terminal' })
  expect((await ui.find({ type: 'Text' }))?.text).toBe('HIGH')
  await ui.unmount()
})
