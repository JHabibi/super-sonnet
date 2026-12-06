// One-shot pixelfx effects, drawn as the sprite's boxes.
//
// An effect paints whole pixels into a frame; each frame is read back row by
// row, runs of one colour become a box, and a box carries on down while the
// rows below repeat it. Light (pixelfx's additive glow) is laid over the
// colour as a translucent box of its own colour.
import { clearFrame, createFrame, createFx } from '../vendor/pixelfx/src/core/index.js'
import * as hitSpark from '../vendor/pixelfx/src/fx/impacts/hit-spark.js'
import * as poof from '../vendor/pixelfx/src/fx/spawn/poof.js'

export type Put = (x: number, y: number, w: number, h: number, color: string) => void

type Live = {
  update: (dt: number) => void
  draw: (frame: Frame, layer: 'front' | 'back') => void
  done: () => boolean
}
type Frame = { w: number; h: number; ox: number; oy: number; color: Uint32Array; light: Uint32Array }
type Mod = { meta?: { size?: readonly number[]; origin?: readonly number[] } }

// Poof: a bud pops out of Clawd. Hit spark: one lands back in him.
export const EFFECTS = { hitSpark, poof } as const
export type EffectName = keyof typeof EFFECTS

export type Effect = {
  live: Live
  frame: Frame
  // Where the effect's origin is, in Clawd pixels, and how big one of its
  // pixels is there.
  x: number
  y: number
  px: number
  step: number
}

export function spawnEffect(name: EffectName, x: number, y: number, px: number, step: number, options: Record<string, unknown> = {}): Effect {
  const mod = EFFECTS[name] as unknown as Mod
  const [w = 64, h = 64] = mod.meta?.size ?? []
  const [ox = w / 2, oy = h] = mod.meta?.origin ?? []
  // The frame is the effect's own canvas, its origin where the effect's is.
  const frame = createFrame(w, h, -ox, -oy) as Frame
  const live = createFx(mod as never, { x: 0, y: 0, ...options }) as unknown as Live
  return { live, frame, x, y, px, step }
}

const hex2 = (v: number) => (v < 16 ? '0' : '') + v.toString(16)
// A pixel's colour as a box colour, snapped to fewer steps so runs merge.
function colorOf(c: number, alphaK = 1): string {
  const r = c & 255
  const g = (c >>> 8) & 255
  const b = (c >>> 16) & 255
  const a = Math.round(((c >>> 24) / 255) * alphaK * 8) / 8
  if (a <= 0) return ''
  const q = (v: number) => Math.min(255, Math.round(v / 17) * 17)
  return '#' + hex2(q(r)) + hex2(q(g)) + hex2(q(b)) + (a >= 1 ? '' : hex2(Math.round(a * 255)))
}
function lightOf(l: number, k: number): string {
  const r = l & 255
  const g = (l >>> 8) & 255
  const b = (l >>> 16) & 255
  const m = Math.max(r, g, b)
  if (m < 12) return ''
  // Light over nothing: its colour at full brightness, as see-through as it is dim.
  const s = 255 / m
  const q = (v: number) => Math.min(255, Math.round((v * s) / 17) * 17)
  const a = Math.round(Math.min(1, (m / 255) * k) * 6) / 6
  return a <= 0 ? '' : '#' + hex2(q(r)) + hex2(q(g)) + hex2(q(b)) + hex2(Math.round(a * 255))
}

// Paints one buffer of the frame as boxes.
function boxes(put: Put, e: Effect, buf: Uint32Array, paint: (v: number) => string) {
  // Read every `step`th pixel: the effect at a coarser grain, the same size.
  const step = e.step
  const W = e.frame.w
  const w = Math.floor(W / step)
  const h = Math.floor(e.frame.h / step)
  const px = e.px * step
  const x0 = e.x + e.frame.ox * e.px
  const y0 = e.y + e.frame.oy * e.px
  const at = (x: number, y: number) => buf[(y * step + (step >> 1)) * W + x * step + (step >> 1)] ?? 0
  type Open = { x: number; n: number; y: number; h: number; c: string }
  let open = new Map<string, Open>()
  const flush = (o: Open) => put(x0 + o.x * px, y0 + o.y * px, o.n * px + 0.02, o.h * px + 0.02, o.c)
  for (let y = 0; y <= h; y++) {
    const next = new Map<string, Open>()
    if (y < h) {
      let x = 0
      while (x < w) {
        const c = paint(at(x, y))
        let n = 1
        while (x + n < w && paint(at(x + n, y)) === c) n++
        if (c) {
          const key = `${x}:${n}:${c}`
          const was = open.get(key)
          if (was) {
            was.h += 1
            next.set(key, was)
            open.delete(key)
          } else next.set(key, { x, n, y, h: 1, c })
        }
        x += n
      }
    }
    for (const o of open.values()) flush(o)
    open = next
  }
}

// Steps every effect on by `dt` seconds, drops the finished ones, and draws the rest.
export function stepEffects(list: Effect[], dt: number): Effect[] {
  for (const e of list) e.live.update(dt)
  return list.filter(e => !e.live.done())
}
export function drawEffects(put: Put, list: readonly Effect[], light = 1) {
  for (const e of list) {
    clearFrame(e.frame)
    e.live.draw(e.frame, 'back')
    e.live.draw(e.frame, 'front')
    boxes(put, e, e.frame.color, v => colorOf(v))
    boxes(put, e, e.frame.light, v => lightOf(v, light))
  }
}
