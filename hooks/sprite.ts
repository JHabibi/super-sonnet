import type { ClientModule, RenderElement } from 'claude-code'

import { type Buds, type Look, drawBuds, hidden, isBusy, makeBuds, poseOf, stepBuds, syncAgents } from './buds'
import { ANIMS, BOX, FRAMES, HEADS } from './clawd-frames'
import { type BoxSheet, PIXI_BOXES } from './pixi-boxes'

// Clawd beside the prompt: the app's own Clawd animations, with an aura and
// hair that follow the effort level. Everything is drawn from translucent rectangles
// measured in fractions of a character cell, so it stays crisp at any zoom.
// The auras, embers, lightning and power-up bursts are the Pixi.js remake's
// own frames, cut into rectangles by lab/bake/boxes.py (pixi-boxes.ts).

export type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max' | 'ultra'
type Props = { level: Level; label: string; ink: string; rows: number; cols: number; center: number; isWorking: boolean; agents?: string[] }
// `sub` counts half frames: Clawd and his aura move every other one, the buds
// on every one, so they glide.
export type Rec = { from: Level; level: Level; isWorking: boolean; changedAt: number; n: number; sub: number; buds: Buds; strip: number }

export const TICK = 80 // ms per frame
const DT = TICK / 1000
const HALF = TICK / 2 // ms per half frame, while buds are out
// The most boxes one drawing holds: a surface module's tree is cut off at
// 100,000 characters, about 750 of these.
const MAX_BOXES = 680
const UC = 0.42 // one Clawd pixel, in columns
const UL = UC / 2 // one Clawd pixel, in rows
const FADE = 9 // frames one form takes to give way to the next
const CELL = 0.5 // one cell of the app's frames, in Clawd pixels

const recs = new WeakMap<object, Rec>()

// ---- small helpers ---------------------------------------------------------

function hash(a: number, b = 0): number {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}
const fract = (v: number) => v - Math.floor(v)
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const smooth = (u: number) => u * u * (3 - 2 * u)
const r2 = (v: number) => Math.round(v * 100) / 100
function mix(a: string, b: string, k: number): string {
  let out = '#'
  for (let i = 1; i < 7; i += 2) {
    const va = parseInt(a.slice(i, i + 2), 16)
    const vb = parseInt(b.slice(i, i + 2), 16)
    const v = Math.round(va + (vb - va) * k)
    out += (v < 16 ? '0' : '') + v.toString(16)
  }
  return out
}
// The opacity each of two overlapping layers needs to add up to `a`.
const half2 = (a: number) => 1 - Math.sqrt(1 - clamp(a, 0, 0.999))
function alpha(hex: string, a: number): string {
  const v = Math.round(clamp(a, 0, 1) * 255)
  return hex + (v < 16 ? '0' : '') + v.toString(16)
}

// ---- what each effort level looks like -------------------------------------

type Flame = {
  outer: string
  mid: string
  core: string
  glow: string
  height: number // tallest tongue, in Clawd pixels
  reach: number // half-width at the ground
  speed: number
  sharp?: boolean // thin, tall wisps that shoot straight up
}
export type Form = {
  flame?: Flame
  halo?: { color: string; strength: number }
  hair?: { main: string; shade: string; light: string; scale: number }
  eye: string
  rim?: string
  twinkles: number
  twinkle: string
  sparks: number
  spark: string
  bolts: number
  bolt: string
  shake: number
  tint?: string // flushes Clawd's body toward this colour on each surge
  beam?: string // a column of light rising out of the aura
  quake?: string // dust and rock chips kicked up from the ground
  pulse?: number // seconds between surges
}

const GOLD = { main: '#ffcf1f', shade: '#d98f00', light: '#fff6b8' }
export const FORMS: Record<Level, Form> = {
  low: { eye: '#1b1b1a', twinkles: 0, twinkle: '', sparks: 0, spark: '', bolts: 0, bolt: '', shake: 0 },
  medium: {
    halo: { color: '#ffd84d', strength: 0.085 },
    eye: '#1b1b1a',
    rim: '#ffe9a3',
    twinkles: 7,
    twinkle: '#fff3b0',
    sparks: 5,
    spark: '#ffe98a',
    bolts: 0,
    bolt: '',
    shake: 0,
  },
  high: {
    flame: { outer: '#ff9a00', mid: '#ffc81a', core: '#fff3ad', glow: '#ffcb3d', height: 21, reach: 10, speed: 1 },
    hair: { ...GOLD, scale: 1 },
    eye: '#0b4f4a',
    rim: '#fff2a6',
    twinkles: 0,
    twinkle: '',
    sparks: 12,
    spark: '#fff6c2',
    bolts: 0,
    bolt: '',
    shake: 0,
  },
  xhigh: {
    flame: { outer: '#ff9200', mid: '#ffc81a', core: '#fff7c4', glow: '#ffcb3d', height: 24, reach: 10.5, speed: 1.25 },
    hair: { ...GOLD, scale: 1.22 },
    eye: '#0b4f4a',
    rim: '#fff6c0',
    twinkles: 0,
    twinkle: '',
    sparks: 16,
    spark: '#fff6c2',
    bolts: 3,
    bolt: '#58b8ff',
    shake: 0.1,
  },
  max: {
    flame: { outer: '#1a55e8', mid: '#25b4ff', core: '#d9f7ff', glow: '#3d9dff', height: 28, reach: 11, speed: 1.6 },
    hair: { main: '#31bcff', shade: '#0b6fd8', light: '#c9f3ff', scale: 1.15 },
    eye: '#0a3f73',
    rim: '#bff1ff',
    twinkles: 5,
    twinkle: '#e8fbff',
    sparks: 24,
    spark: '#d6f6ff',
    bolts: 3,
    bolt: '#7fe0ff',
    shake: 0.18,
  },
  // Kioken, for ultracode: the base form pushed past its limit. Dark hair, a
  // crimson aura of sharp pink-white wisps that surges on a beat, his body
  // flushed red, a pink beam into the sky, and the ground cracking around him.
  ultra: {
    flame: { outer: '#c8102e', mid: '#ff3b66', core: '#ffc9da', glow: '#ff2448', height: 30, reach: 11, speed: 1.9, sharp: true },
    hair: { main: '#2b0c12', shade: '#160509', light: '#ff6a88', scale: 1.05 },
    eye: '#5c0a14',
    rim: '#ff9fb4',
    twinkles: 0,
    twinkle: '',
    sparks: 30,
    spark: '#ffc2d2',
    bolts: 0,
    bolt: '',
    shake: 0.22,
    tint: '#e5263a',
    beam: '#ff5c8a',
    quake: '#ff6a3d',
    pulse: 0.85,
  },
}

// ---- Clawd's own frames ------------------------------------------------------

const CLAWD_INK = ['', '#d97757', '#be694d', '#141413', '#8b8b8b', '#d97757']
export const STILL = ANIMS.Laptop[0] ?? 0

// What he does, a frame every tick: stands still a while, then plays one of
// the app's animations, in turn.
export const PLAYLIST: number[] = []
for (const name of ['Laptop', 'Stretching', 'CrabWalking', 'Snooze'] as const) {
  for (let i = 0; i < 90; i++) PLAYLIST.push(STILL)
  PLAYLIST.push(...ANIMS[name])
}
const frameAt = (n: number) => PLAYLIST[n % PLAYLIST.length] ?? STILL

type Rect = readonly [x: number, y: number, w: number, h: number, c: number]
const decoded = new Map<number, Rect[]>()
function rectsOf(frame: number): Rect[] {
  let list = decoded.get(frame)
  if (!list) {
    list = []
    const text = FRAMES[frame] ?? ''
    for (let i = 0; i + 4 < text.length; i += 5) {
      const v = (k: number) => parseInt(text.charAt(i + k), 36)
      list.push([v(0), v(1), v(2), v(3), v(4)])
    }
    decoded.set(frame, list)
  }
  return list
}

// Hair spikes along the top of the head: where each stands (0 to 1 across
// it), how wide and tall it is in Clawd pixels, how far its tip leans, and
// which row it is in (0 at the back).
type Spike = readonly [at: number, w: number, h: number, lean: number, row: number]
const SPIKES: readonly Spike[] = [
  [0.22, 3.6, 5.4, -1.2, 0],
  [0.78, 3.6, 5.4, 1.2, 0],
  [0.08, 3.0, 3.8, -1.5, 1],
  [0.5, 3.8, 6.6, 0.25, 1],
  [0.92, 3.0, 3.8, 1.5, 1],
  [0.3, 2.6, 2.4, -0.8, 2],
  [0.68, 2.8, 3.1, 0.6, 2],
]
export type Hair = { main: string; shade: string; light: string; scale: number }

// Where the hair stands on a frame: the head's span and the row its foot is on.
// In the lean frames of Stretching the head's top row is a short step and the
// row below it is wider, so the hair takes the wider row (up to the head's
// usual 16 cells) and stands on it, or a notch of head shows beside it.
const heads = new Map<number, readonly [number, number, number]>()
export function headOf(frame: number): readonly [number, number, number] | undefined {
  const known = heads.get(frame)
  if (known) return known
  const head = HEADS[frame]
  if (!head) return undefined
  const body = rectsOf(frame).filter(r => r[4] === 1 || r[4] === 2 || r[4] === 5)
  const span = (y: number) => {
    const on = body.filter(r => r[1] <= y && r[1] + r[3] > y)
    return on.length ? [Math.min(...on.map(r => r[0])), Math.max(...on.map(r => r[0] + r[2]))] : [head[0], head[1]]
  }
  let x0 = head[0]
  let x1 = head[1]
  const [b0 = x0, b1 = x1] = span(head[2] + 1)
  let need = 16 - (x1 - x0)
  const left = Math.max(0, Math.min(need, x0 - b0))
  x0 -= left
  need -= left
  x1 += Math.max(0, Math.min(need, b1 - x1))
  const out = [x0, x1, x0 < head[0] || x1 > head[1] ? head[2] + 1 : head[2]] as const
  heads.set(frame, out)
  return out
}

// ---- drawing ----------------------------------------------------------------

export type Put = (x: number, y: number, w: number, h: number, color: string) => void

// The aura: an egg of flame around Clawd whose edge breaks into spikes that
// fan up and out, in three nested bands that brighten toward the middle.
function drawAura(put: Put, fl: Flame, cx: number, ground: number, t: number, n: number, boost: number, k: number, col = 0.5) {
  const cy = ground - 4.6
  const up = (fl.height - 4.6) * boost
  const Ru = up * 0.55
  const Rs = fl.reach * 0.66
  const Rd = 5.6
  const K = fl.sharp ? 13 : 9
  const spikes: { a: number; w: number; e: number }[] = []
  for (let i = 0; i < K; i++) {
    const u = -1 + (2 * i) / (K - 1)
    const a0 = u * 1.5 + (hash(i, 7) - 0.5) * 0.12
    const saw = fract(t * fl.speed * (0.9 + hash(i, 3) * 1.1) + hash(i, 5))
    const flick = 0.55 + 0.45 * (saw < 0.8 ? saw / 0.8 : 1 - (saw - 0.8) / 0.2)
    const jitter = 0.95 + 0.1 * hash(n, i + 40)
    const e = (up - Ru) * (0.15 + 0.85 * Math.pow(Math.max(0, Math.cos(a0)), 1.5)) * (0.75 + 0.25 * hash(i, 9)) * flick * jitter * (fl.sharp ? 1.3 : 1)
    const w = fl.sharp ? 0.11 + 0.06 * hash(i, 11) : 0.17 + 0.08 * hash(i, 11)
    spikes.push({ a: a0 + 0.07 * Math.sin(t * 4 + i * 1.9), w, e })
  }
  const radius = (a: number) => {
    const ca = Math.cos(a)
    const sa = Math.sin(a)
    const rv = ca >= 0 ? Ru : Rd
    let r = 1 / Math.sqrt((ca * ca) / (rv * rv) + (sa * sa) / (Rs * Rs))
    let extra = 0
    for (const sp of spikes) {
      const d = Math.abs(a - sp.a) / sp.w
      if (d < 1) extra = Math.max(extra, sp.e * Math.pow(1 - d, 1.3))
    }
    r += extra
    return r
  }
  // A soft bloom behind everything.
  drawEllipse(put, cx, cy - 2.5, Rs * 1.5, Ru * 1.45, ground, fl.glow, 0.1 * k, 1)
  drawEllipse(put, cx, cy - 2, Rs * 1.2, Ru * 1.2, ground, fl.glow, 0.12 * k, 1)

  const row = 0.25
  const half = Math.ceil(Rs + 3)
  const top = Math.max(0, ground - up - 4.5)
  const bands: [at: number, color: string][] = [
    [1, alpha(fl.outer, half2(0.56 * k))],
    [0.76, alpha(fl.mid, half2(0.7 * k))],
    [0.5, alpha(fl.core, half2(0.78 * k))],
  ]
  for (let x = -half; x < half; x += col) {
    const dx = x + col
    const from: number[] = [-1, -1, -1]
    for (let y = top; y <= ground + row / 2; y += row) {
      const dy = y + row / 2 - cy
      const ended = y >= ground
      // The egg narrows as it climbs, which bends the side spikes upward.
      const wx = dx * (1 + 0.05 * Math.max(0, -dy))
      const ratio = ended ? 9 : Math.hypot(wx, dy) / radius(Math.atan2(wx, -dy))
      for (let k = 0; k < 3; k++) {
        const band = bands[k]
        if (!band) continue
        const start = from[k] ?? -1
        if (ratio < band[0]) {
          if (start < 0) from[k] = y
        } else if (start >= 0) {
          put(cx + x, start, col * 2, y - start, band[1])
          from[k] = -1
        }
      }
    }
  }
}

// A soft-edged ellipse. Like every see-through shape here it is drawn as
// strips twice as wide as their spacing, so each point lies under two of
// them and no seam shows where neighbours meet.
function drawEllipse(put: Put, cx: number, cy: number, rx: number, ry: number, ground: number, hex: string, a: number, col = 0.5) {
  const color = alpha(hex, half2(a))
  for (let x = -rx - col; x < rx; x += col) {
    const u = (x + col) / rx
    if (u * u >= 1) continue
    const half = ry * Math.sqrt(1 - u * u)
    const top = cy - half
    const bottom = Math.min(ground, cy + half)
    if (bottom - top > 0.2) put(cx + x, top, col * 2, bottom - top, color)
  }
}

function drawTwinkles(put: Put, count: number, color: string, cx: number, cy: number, t: number, k: number) {
  for (let i = 0; i < count; i++) {
    const period = 1.5 + hash(i, 21) * 1.6
    const cycle = Math.floor(t / period + hash(i, 22))
    const ph = fract(t / period + hash(i, 22))
    const b = Math.pow(Math.sin(Math.PI * ph), 2)
    if (b < 0.08) continue
    const ang = hash(i, cycle + 23) * Math.PI * 2
    const d = 6.2 + hash(i, cycle + 24) * 4.2
    const x = cx + Math.cos(ang) * d
    const y = cy - 2.5 + Math.sin(ang) * d * 0.85
    const arm = 0.3 + 1.1 * b
    const c = alpha(color, (0.35 + 0.65 * b) * k)
    put(x - arm, y - 0.11, arm * 2, 0.22, c)
    put(x - 0.11, y - arm, 0.22, arm * 2, c)
    put(x - 0.25, y - 0.25, 0.5, 0.5, alpha('#ffffff', b * k))
  }
}

function drawSparks(put: Put, count: number, color: string, cx: number, ground: number, reach: number, rise: number, t: number, speed: number, k: number) {
  for (let i = 0; i < count; i++) {
    const period = (0.7 + hash(i, 31) * 0.9) / speed
    const cycle = Math.floor(t / period + hash(i, 32))
    const ph = fract(t / period + hash(i, 32))
    const x = cx + (hash(i, cycle + 33) * 2 - 1) * reach
    const y = ground - 1 - ph * rise * (0.55 + 0.45 * hash(i, 34))
    const len = 0.5 + hash(i, 35) * 1.4
    put(x, y, 0.24, len, alpha(color, Math.sin(Math.PI * ph) * 0.95 * k))
  }
}

// Lightning: jagged paths plotted on a half-pixel grid, each lit pixel a thin
// white core over a wider glow.
function drawBolts(put: Put, count: number, color: string, cx: number, cy: number, n: number) {
  const G = 0.5
  const lit = new Map<number, Set<number>>()
  const mark = (gx: number, gy: number) => {
    let row = lit.get(gy)
    if (!row) lit.set(gy, (row = new Set()))
    row.add(gx)
  }
  const line = (x0: number, y0: number, x1: number, y1: number) => {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / G))
    for (let s = 0; s <= steps; s++) {
      mark(Math.round((x0 + ((x1 - x0) * s) / steps) / G), Math.round((y0 + ((y1 - y0) * s) / steps) / G))
    }
  }
  const era = Math.floor(n / 3)
  for (let b = 0; b < count; b++) {
    const seed = era * 31 + b * 977
    if (hash(seed, 1) > 0.6 || n % 3 === 2) continue
    let k = 2
    const rnd = () => hash(seed, k++)
    const ang = rnd() * Math.PI * 2
    let x = Math.cos(ang) * (4.5 + rnd() * 2.5)
    let y = Math.sin(ang) * (3 + rnd() * 3.5) - 1.5
    let dir = ang + Math.PI / 2 + (rnd() - 0.5) * 1.2
    const segs = 5 + Math.floor(rnd() * 3)
    for (let s = 0; s < segs; s++) {
      dir += (rnd() - 0.5) * 1.9
      const len = 1.3 + rnd() * 1.5
      let nx = x + Math.cos(dir) * len
      let ny = y + Math.sin(dir) * len * 0.9
      if (Math.hypot(nx, ny) > 10) {
        dir += Math.PI * 0.6
        nx = x + Math.cos(dir) * len
        ny = y + Math.sin(dir) * len * 0.9
      }
      line(x, y, nx, ny)
      if (s === 2 && rnd() > 0.5) {
        const bd = dir + (rnd() > 0.5 ? 1 : -1) * 0.9
        line(nx, ny, nx + Math.cos(bd) * 1.6, ny + Math.sin(bd) * 1.6)
      }
      x = nx
      y = ny
    }
  }
  const glow = alpha(color, 0.42)
  const runs: [gy: number, from: number, to: number][] = []
  for (const [gy, row] of lit) {
    const xs = [...row].sort((a, b) => a - b)
    let from = xs[0] ?? 0
    let prev = from
    for (const gx of xs.slice(1)) {
      if (gx > prev + 1) {
        runs.push([gy, from, prev])
        from = gx
      }
      prev = gx
    }
    runs.push([gy, from, prev])
  }
  for (const [gy, from, to] of runs) put(cx + (from - 0.6) * G, cy + (gy - 0.6) * G, (to - from + 2.2) * G, G * 2.2, glow)
  for (const [gy, from, to] of runs) put(cx + from * G, cy + gy * G, (to - from + 1) * G + 0.06, G + 0.06, '#ffffff')
}

// Clawd himself: one of the app's own frames, his eyes and top edge tinted
// by the form he is in, and his hair standing on his head.
export function drawClawd(put0: Put, frame: number, eye: string, rim: string | undefined, hair: Hair | undefined, left: number, ground: number, t: number, tint?: string, tintK = 0, sx = 1, sy = 1) {
  // Squash and stretch, about the middle of his feet.
  const ox = left + 15 * CELL
  const put: Put = sx === 1 && sy === 1 ? put0 : (x, y, w, h, c) => put0(ox + (x - ox) * sx, ground - (ground - y) * sy, w * sx, h * sy, c)
  const top = ground - BOX.height * CELL
  const ink = [...CLAWD_INK]
  ink[3] = eye
  if (rim) ink[5] = mix('#d97757', rim, 0.6)
  if (tint && tintK > 0) for (const i of [1, 2, 5]) ink[i] = mix(ink[i] ?? '', i === 2 ? mix(tint, '#5a0a10', 0.45) : tint, tintK)
  for (const [x, y, w, h, c] of rectsOf(frame)) {
    // A sliver of overlap, so no hairline shows between neighbours.
    put(left + x * CELL, top + y * CELL, w * CELL + 0.08, h * CELL + 0.08, ink[c] ?? '')
  }
  const head = headOf(frame)
  if (!hair || !head || hair.scale < 0.05) return

  const G = 0.25
  const x0 = left + head[0] * CELL
  const width = (head[1] - head[0]) * CELL
  const foot = top + head[2] * CELL
  const tall = 7.4 * hair.scale + 1
  const GW = Math.ceil((width + 6) / G)
  const GH = Math.ceil(tall / G)
  const gx0 = x0 - 3
  const gy0 = foot - tall
  const grid = new Uint8Array(GW * GH)
  const palette = ['', hair.main, hair.shade, hair.light, mix(hair.shade, '#2a1400', 0.3)]
  // The scalp, then each spike: the back row first, and darker.
  for (let gx = Math.round(3 / G); gx < Math.round((3 + width) / G); gx++) {
    for (let gy = GH - 2; gy < GH; gy++) grid[gy * GW + gx] = 2
  }
  SPIKES.forEach((spike, i) => {
    const [at, w, h0, lean0, row] = spike
    const base = 3 + at * width
    const a = w / 2
    const h = h0 * hair.scale * (0.96 + 0.06 * Math.sin(t * 9 + i * 1.7))
    const tip = base + clamp(lean0 + Math.sin(t * 7 + i * 2.3) * 0.16, -a * 0.85, a * 0.85)
    const g0 = Math.max(0, Math.floor((base - a) / G))
    const g1 = Math.min(GW - 1, Math.ceil((base + a) / G))
    for (let gx = g0; gx <= g1; gx++) {
      const m = (gx + 0.5) * G
      const k = m <= tip ? (m - (base - a)) / (tip - (base - a)) : (base + a - m) / (base + a - tip)
      if (k <= 0) continue
      const hh = h * Math.pow(Math.min(1, k), 0.85)
      // Lit from the left: the right flank of each spike is in shade.
      const shaded = m > tip + a * 0.16
      const streak = row > 0 && !shaded && m > tip - a * 0.5 && m < tip - a * 0.08
      const y0 = Math.max(0, Math.round((tall - hh) / G))
      for (let gy = y0; gy < GH; gy++) {
        const rise = (tall - (gy + 0.5) * G) / hh
        let color = row === 0 ? (shaded ? 4 : 2) : shaded ? 2 : 1
        if (streak && rise > 0.12 && rise < 0.66) color = 3
        grid[gy * GW + gx] = color
      }
    }
  })

  // Turn the grid into as few rectangles as it takes: runs down each column,
  // widened across neighbouring columns that hold the same run.
  type Open = { x: number; w: number }
  let open = new Map<string, Open>()
  const flush = (key: string, o: Open) => {
    const [a, b, color] = key.split(':')
    const from = Number(a)
    const to = Number(b)
    put(gx0 + o.x * G, gy0 + from * G, o.w * G + 0.08, (to - from) * G + 0.08, palette[Number(color)] ?? '')
  }
  for (let gx = 0; gx <= GW; gx++) {
    const next = new Map<string, Open>()
    if (gx < GW) {
      let start = 0
      let cur = grid[gx] ?? 0
      for (let gy = 1; gy <= GH; gy++) {
        const v = gy < GH ? (grid[gy * GW + gx] ?? 0) : 0
        if (v === cur && gy < GH) continue
        if (cur) {
          const key = `${start}:${gy}:${cur}`
          const was = open.get(key)
          if (was) {
            was.w += 1
            next.set(key, was)
            open.delete(key)
          } else next.set(key, { x: gx, w: 1 })
        }
        start = gy
        cur = v
      }
    }
    for (const [key, o] of open) flush(key, o)
    open = next
  }
}

// Kioken's beat: a flare at the start of each period that dies away.
export const surgeOf = (form: Form, t: number) => (form.pulse ? Math.exp(-fract(t / form.pulse) * 5) : 0)

// Behind Kioken's aura: a red wash, a lit crater at his feet, and a beam of
// light straight up out of the flame, drawn as soft overlapping strips.
function drawKiokenBehind(put: Put, form: Form, k: number, cx: number, ground: number, t: number, col = 0.5) {
  const glow = form.flame?.glow ?? '#ff2448'
  const surge = surgeOf(form, t)
  // The wash in three soft steps that thin out well inside the box, so no hard
  // edge of red shows where the box ends.
  for (const [rx, ry] of [[14, 17], [11, 14], [8, 11]] as const) {
    drawEllipse(put, cx, ground - 7, rx, ry, ground, glow, (0.03 + 0.02 * surge) * k, col * 2)
  }
  if (form.quake) drawEllipse(put, cx, ground, 15 * (1 + 0.15 * surge), 1.4, ground, form.quake, (0.15 + 0.25 * surge) * k, col)
  if (!form.beam) return
  const half = 3 * (1 + 0.6 * surge) * (0.92 + 0.08 * Math.sin(t * 31))
  const foot = ground - 6
  const top = foot - 20 // just past the tallest wisps, not up into the sky
  for (let x = -half - col; x < half; x += col) {
    const d = Math.abs(x + col) / half
    if (d >= 1) continue
    const a = Math.pow(1 - d, 2.4) * (0.45 + 0.4 * surge) * k
    // Brightest at the flame, fading out toward the top in four steps.
    for (let j = 0; j < 4; j++) {
      const y0 = top + ((foot - top) * j) / 4
      const y1 = top + ((foot - top) * (j + 1)) / 4
      put(cx + x, y0, col * 2, y1 - y0, alpha(form.beam, half2(a * (0.3 + 0.7 * ((j + 1) / 4)))))
    }
  }
}

// Dust thrown out along the ground and chips of rock flung up, once each
// surge, behind Clawd so none of it lands on his face.
function drawKiokenDebris(put: Put, form: Form, k: number, cx: number, ground: number, t: number) {
  if (!form.pulse || !form.quake || k < 0.5) return
  const per = form.pulse
  const cycle = Math.floor(t / per)
  const ph = fract(t / per)
  const tau = ph * per
  for (let i = 0; i < 10; i++) {
    const side = hash(cycle, i * 3) < 0.5 ? -1 : 1
    const x = cx + side * (2 + hash(cycle, i * 3 + 1) * 4 + tau * (10 + 16 * hash(cycle, i * 3 + 2)) * (1 - ph * 0.5))
    const size = 0.6 + hash(i, cycle + 5) * 0.7
    const y = ground - size - hash(i, cycle + 6) * 0.8 - tau * 1.5
    put(x - size / 2, y, size, size, alpha(mix(form.quake, '#5a0a10', ph), Math.pow(1 - ph, 1.5) * 0.65 * k))
  }
  for (let i = 0; i < 6; i++) {
    const x = cx + (hash(cycle, i + 40) * 2 - 1) * 9 + (hash(cycle, i + 50) - 0.5) * 8 * tau
    const y = ground - 0.2 - (10 + hash(cycle, i + 60) * 14) * tau + 19 * tau * tau
    if (y >= ground - 0.3) continue
    const size = 0.4 + hash(cycle, i + 70) * 0.4
    put(x, y, size, size, alpha('#3a1210', k))
    put(x, y, size, size * 0.4, alpha('#ff7a5a', 0.8 * k))
  }
}

// ---- the Pixi.js frames, as rectangles --------------------------------------

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
const B64_AT = new Map([...B64].map((c, i) => [c, i]))
const sheetRects = new Map<string, Uint8Array>()
const UP_FRAMES = 18 // the power-up burst, played once as a form arrives

function rects(key: string, sheet: BoxSheet, i: number): Uint8Array {
  const id = `${key}/${i}`
  let r = sheetRects.get(id)
  if (!r) {
    const s = sheet.frames[i] ?? ''
    r = new Uint8Array(s.length)
    for (let j = 0; j < s.length; j++) r[j] = B64_AT.get(s[j] ?? 'A') ?? 0
    sheetRects.set(id, r)
  }
  return r
}

// One frame of a sheet, at strength k, its anchor at Clawd's feet; faintest
// rectangles first. False where the form has no such sheet.
function drawSheet(put: Put, layer: 'behind' | 'front' | 'up', level: Level, i: number, k: number, cx: number, ground: number): boolean {
  const key = `${layer}.${level}`
  const sheet = PIXI_BOXES[key]
  if (!sheet) return false
  if (k <= 0.01) return true
  const r = rects(key, sheet, ((i % sheet.frames.length) + sheet.frames.length) % sheet.frames.length)
  const x0 = cx + sheet.ox
  const y0 = ground + sheet.oy
  for (let j = 0; j + 4 < r.length; j += 5) {
    const c = r[j + 4] ?? 0
    const a = (sheet.alphas[c] ?? 0) * k
    if (a < 0.02) continue
    put(x0 + (r[j] ?? 0) * sheet.cw, y0 + (r[j + 1] ?? 0) * sheet.ch, (r[j + 2] ?? 0) * sheet.cw, (r[j + 3] ?? 0) * sheet.ch, alpha(sheet.colors[c] ?? '#ffffff', a))
  }
  return true
}

function needsFrame(rec: Rec): boolean {
  return rec.level !== 'low' || rec.n - rec.changedAt <= Math.max(FADE, UP_FRAMES) + 1 || frameAt(rec.n) !== frameAt(rec.n - 1)
}

// Everything a form adds around Clawd, at a strength from 0 to 1.
export function drawBehind(put: Put, form: Form, k: number, cx: number, ground: number, t: number, n: number, rec: Rec) {
  const work = rec.isWorking ? 1.12 : 1
  if (form.halo) {
    // A faint breathing glow, in four soft steps.
    const pulse = 1 + 0.07 * Math.sin(t * 2.2)
    for (let j = 0; j < 4; j++) {
      const f = (1 - j * 0.2) * pulse * work
      drawEllipse(put, cx, ground - 5.5, 10 * f, 10.5 * f, ground, form.halo.color, form.halo.strength * (1 + j * 0.25) * k)
    }
  }
  if (form.pulse) drawKiokenBehind(put, form, k, cx, ground, t, rec.strip)
  if (form.flame) drawAura(put, form.flame, cx, ground, t * work, n, (0.55 + 0.45 * k) * (rec.isWorking ? 1.05 : 1) * (1 + 0.14 * surgeOf(form, t)), k, rec.strip)
  if (form.pulse) drawKiokenDebris(put, form, k, cx, ground, t)
  if (form.sparks) {
    drawSparks(put, form.sparks, form.spark, cx, ground, form.flame ? form.flame.reach * 0.7 : 6.5, form.flame ? form.flame.height * 0.9 : 10, t, form.flame?.speed ?? 0.45, k)
  }
}
export function drawInFront(put: Put, form: Form, k: number, cx: number, ground: number, t: number, n: number) {
  if (form.twinkles) drawTwinkles(put, form.twinkles, form.twinkle, cx, ground - 4.5, t, k)
  if (form.bolts && k > 0.5) drawBolts(put, form.bolts, form.bolt, cx, ground - 6.5, n)
}

const Sprite: ClientModule<Props> = (props, surface) => {
  let rec = recs.get(surface)
  if (!rec) {
    const sub = typeof surface.state === 'number' ? surface.state : 0
    rec = { from: props.level, level: props.level, isWorking: props.isWorking, changedAt: -100, n: sub >> 1, sub, buds: makeBuds(), strip: 0.5 }
    rec.buds.t = sub * (HALF / 1000)
    recs.set(surface, rec)
    if (surface.state === undefined) {
      const live = rec
      surface.every(HALF, () => {
        if (!surface.isWindowFocused || surface.isMotionReduced) return
        live.sub += 1
        live.n = live.sub >> 1
        const whole = (live.sub & 1) === 0
        if ((whole && needsFrame(live)) || isBusy(live.buds)) surface.setState(live.sub)
      })
    }
  }
  if (rec.level !== props.level) {
    rec.from = rec.level
    rec.level = props.level
    rec.changedAt = rec.n
  }
  rec.isWorking = props.isWorking

  const { Box, Text } = surface.elements
  const cols = props.cols
  const rows = surface.rows > 0 ? surface.rows : props.rows
  const W = cols / UC
  const H = rows / UL
  let out: RenderElement[] = []
  const put: Put = (x, y, w, h, color) => {
    const x0 = Math.max(0, x)
    const y0 = Math.max(0, y)
    const x1 = Math.min(W, x + w)
    const y1 = Math.min(H, y + h)
    if (x1 - x0 < 0.02 || y1 - y0 < 0.02 || !color) return
    out.push(
      Box({
        position: 'absolute',
        left: r2(x0 * UC),
        top: r2(y0 * UL),
        width: r2((x1 - x0) * UC),
        height: r2((y1 - y0) * UL),
        backgroundColor: color,
      }),
    )
  }

  const still = surface.isMotionReduced
  const n = rec.n
  const t = rec.sub * (HALF / 1000)
  const cx = props.center / UC
  const ground = H
  // One form gives way to the next: the old one fades as the new one grows.
  const since = n - rec.changedAt
  const k = still || since >= FADE ? 1 : smooth(clamp(since / FADE, 0, 1))
  const now = FORMS[rec.level]
  const was = FORMS[rec.from]

  // The subagents' buds; their effects take the form's colour.
  const geo = { cx, ground }
  const look: Look = { tone: now.flame?.glow ?? now.halo?.color ?? '#ffcf8a', lit: now.flame ? 1 : now.halo ? 0.6 : 0 }
  const buds = rec.buds
  syncAgents(buds, props.agents ?? [], still, geo)
  if (!still) stepBuds(buds, t, geo, look)
  const pose = still ? { dx: 0, sx: 1, sy: 1, flash: 0 } : poseOf(buds)

  // With a crowd of buds out, the aura is drawn in wider strips, so the
  // drawing stays within its bounds.
  rec.strip = buds.list.length > 0 ? 0.75 : 0.5
  // The aura: the Pixi.js frames, the old one fading as the new one grows.
  // A form with no frames (Low) draws the box aura, which is nothing.
  const loop = still ? 0 : n
  if (k < 1 && !drawSheet(put, 'behind', rec.from, loop, 1 - k, cx, ground)) drawBehind(put, was, 1 - k, cx, ground, t, n, rec)
  if (!drawSheet(put, 'behind', rec.level, loop, k, cx, ground)) drawBehind(put, now, k, cx, ground, t, n, rec)
  const back = out
  out = []
  drawBuds(put, buds, geo, look, still, 'back')

  const hairA = was.hair
  const hairB = now.hair
  const hair: Hair | undefined =
    hairA || hairB
      ? {
          main: mix((hairA ?? hairB)?.main ?? '', (hairB ?? hairA)?.main ?? '', k),
          shade: mix((hairA ?? hairB)?.shade ?? '', (hairB ?? hairA)?.shade ?? '', k),
          light: mix((hairA ?? hairB)?.light ?? '', (hairB ?? hairA)?.light ?? '', k),
          scale: (hairA?.scale ?? 0) * (1 - k) + (hairB?.scale ?? 0) * k,
        }
      : undefined
  const rim = now.rim ?? was.rim
  const shake = still ? 0 : was.shake * (1 - k) + now.shake * k
  const dx = shake ? (hash(n, 91) - 0.5) * 2 * shake : 0
  const lift = shake ? hash(n, 92) * shake : 0
  // The app's frames keep his feet 15 cells from their left edge when he stands.
  const left = cx + dx + pose.dx - 15 * CELL
  // Kioken flushes him red, deepest on each surge; a bud coming home flashes
  // him in his form's colour.
  const red = now.tint ? now : was.tint ? was : undefined
  const redK = red ? (red === now ? k : 1 - k) * (0.48 + 0.34 * (still ? 0 : surgeOf(red, t))) : 0
  const flashK = pose.flash * 0.6
  const tint = flashK > redK ? mix(look.tone, '#ffffff', 0.45) : red?.tint
  drawClawd(put, still ? STILL : frameAt(n), mix(was.eye, now.eye, k), rim, hair, left, ground - lift, t, tint, Math.max(redK, flashK), pose.sx, pose.sy)

  drawBuds(put, buds, geo, look, still, 'front')
  const mid = out
  out = []
  if (!still) {
    // Embers, twinkles and lightning; as a form arrives, its power-up burst.
    if (k < 1 && !drawSheet(put, 'front', rec.from, n, 1 - k, cx, ground)) drawInFront(put, was, 1 - k, cx, ground, t, n)
    if (!drawSheet(put, 'front', rec.level, n, k, cx, ground)) drawInFront(put, now, k, cx, ground, t, n)
    if (rec.changedAt >= 0 && since < UP_FRAMES) drawSheet(put, 'up', rec.level, since, 1, cx, ground)
  }
  const front = out

  // Past the most a drawing may hold, the faintest light gives way first:
  // the aura keeps about two thirds of what Clawd and the buds leave.
  const room = Math.max(0, MAX_BOXES - mid.length)
  const keepBack = Math.min(back.length, Math.max(room - front.length, Math.round(room * 0.66)))
  const keepFront = Math.min(front.length, room - keepBack)
  out = [...back.slice(back.length - keepBack), ...mid, ...front.slice(front.length - keepFront)]

  // The effort's name, at his feet and clear of the aura: on his left, or on
  // his right while buds use the ground on his left.
  const right = props.center - 4.4
  const at = isBusy(buds) ? Math.min(cols - props.label.length, props.center + 4) : right - props.label.length
  out.push(
    Box({
      position: 'absolute',
      left: r2(Math.max(0, at)),
      top: rows - 1,
      children: [Text({ color: props.ink, weight: 'bold', children: props.label })],
    }),
  )
  // More agents than buds: how many more, past the last one.
  const more = hidden(buds)
  if (more > 0 && !still) {
    out.push(Box({ position: 'absolute', left: r2(Math.max(0, (cx - 54) * UC)), top: rows - 1, children: [Text({ color: props.ink, children: `+${more}` })] }))
  }

  return Box({ width: cols, height: rows, children: out })
}

export default Sprite
