// Clawd as one animated SVG, for cloud sessions: their page runs no surface
// module, but plays SVG animation natively. The sprite's own code draws each
// frame; the boxes every frame shares are drawn once, and each frame's own
// boxes are shown in turn by SMIL, so the app animates it with no traffic.
import Sprite from './sprite'

type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max'
type Rect = { x: number; y: number; w: number; h: number; c: string }
type Frame = { rects: Rect[]; label?: { x: number; y: number; text: string; color: string } }

export const CW = 6 // px per column
export const RH = 12 // px per row
const TICK = 80 // ms per frame, as the sprite runs
const BUDGET = 120_000 // characters, under the Svg element's 131072

const r1 = (v: number) => Math.round(v * 10) / 10

function capture(level: Level, label: string, ink: string, cols: number, rows: number, center: number, frames: number): Frame[] {
  let tick: (() => void) | undefined
  let cur: Frame = { rects: [] }
  const Box = (p: any) => {
    if (p.backgroundColor && p.position === 'absolute')
      cur.rects.push({ x: r1(p.left * CW), y: r1(p.top * RH), w: r1(p.width * CW), h: r1(p.height * RH), c: p.backgroundColor })
    const kids = Array.isArray(p.children) ? p.children : []
    for (const k of kids) if (k?.kind === 'text') cur.label = { x: p.left * CW, y: (p.top + 0.8) * RH, text: k.text, color: k.color }
    return { kind: 'box' }
  }
  const Text = (p: any) => ({ kind: 'text', text: String(p.children ?? ''), color: p.color })
  const surface: any = {
    elements: { Box, Text },
    rows,
    state: undefined,
    isMotionReduced: false,
    isWindowFocused: true,
    every: (_ms: number, fn: () => void) => ((tick = fn), { cancel() {} }),
    setState() {},
  }
  const props = { level, label, ink, rows, cols, center, isWorking: false }
  // Start on the form itself, past the fade from the level before.
  Sprite({ ...props }, surface)
  for (let i = 0; i < 12; i++) tick?.()
  const out: Frame[] = []
  for (let i = 0; i < frames; i++) {
    cur = { rects: [] }
    Sprite(props, surface)
    out.push(cur)
    tick?.()
  }
  return out
}

const key = (r: Rect) => `${r.x},${r.y},${r.w},${r.h},${r.c}`

function paths(rects: Rect[]): string {
  const by = new Map<string, string[]>()
  for (const r of rects) {
    const d = `M${r.x} ${r.y}h${r.w}v${r.h}h${-r.w}z`
    const list = by.get(r.c)
    if (list) list.push(d)
    else by.set(r.c, [d])
  }
  let s = ''
  for (const [c, ds] of by) s += `<path fill="${c}" d="${ds.join('')}"/>`
  return s
}

function build(frames: Frame[], width: number, height: number): string {
  const n = frames.length
  const counts = new Map<string, number>()
  for (const f of frames) for (const k of new Set(f.rects.map(key))) counts.set(k, (counts.get(k) ?? 0) + 1)
  const shared = frames[0]?.rects.filter(r => counts.get(key(r)) === n) ?? []
  const sharedKeys = new Set(shared.map(key))
  const dur = n * TICK
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">`
  // The sprite paints in order: what every frame shares is mostly Clawd and
  // his hair, so it goes over each frame's own aura.
  if (n > 1) {
    frames.forEach((f, i) => {
      const own = f.rects.filter(r => !sharedKeys.has(key(r)))
      if (!own.length) return
      const values = i === 0 ? '1;0' : '0;1;0'
      const times = i === 0 ? `0;${(1 / n).toFixed(4)}` : `0;${(i / n).toFixed(4)};${((i + 1) / n).toFixed(4)}`
      s += `<g opacity="${i === 0 ? 1 : 0}"><animate attributeName="opacity" calcMode="discrete" dur="${dur}ms" repeatCount="indefinite" values="${values}" keyTimes="${times}"/>${paths(own)}</g>`
    })
  }
  s += paths(n > 1 ? shared : frames[0]?.rects ?? [])
  const l = frames[0]?.label
  if (l) s += `<text x="${r1(l.x)}" y="${r1(l.y)}" fill="${l.color}" font-family="ui-monospace,Menlo,monospace" font-size="${RH * 0.85}" font-weight="700">${l.text}</text>`
  return s + '</svg>'
}

const cache = new Map<string, { svg: string; frames: number }>()

// The longest loop that fits the budget: frames are tried longest first.
export function clawdSvg(level: Level, label: string, ink: string, cols: number, rows: number, center: number): { svg: string; frames: number; width: number; height: number } {
  const width = cols * CW
  const height = rows * RH
  const id = `${level}|${cols}|${rows}`
  let hit = cache.get(id)
  if (!hit) {
    for (const n of [48, 36, 30, 24, 20, 16, 12, 8, 1]) {
      const svg = build(capture(level, label, ink, cols, rows, center, n), width, height)
      if (svg.length <= BUDGET || n === 1) { hit = { svg, frames: n }; break }
    }
    cache.set(id, hit!)
  }
  return { ...hit!, width, height }
}
