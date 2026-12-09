// Clawd above the message box in the desktop app: one animated Svg, drawn
// from the hooks module.
//
// The desktop app draws an Svg as a picture and plays the SMIL in it, so
// every frame here comes out of the PNG sheets in baked.ts (Clawd's frames in
// each form, each aura as a seamless loop, the pixelfx effects at their own
// resolution), and the markup only says which frame shows where and when.
// The hooks module draws it again when something happens (a form changes, a
// subagent starts or ends); each animation then starts at a negative offset,
// so what was already playing carries on where it was.
//
// Everything is measured in Clawd pixels: ground at y = H, Clawd's feet at
// x = cx. Times are in seconds, on the clock the caller passes.
import { SHEETS, type Sheet } from './baked'
import { ANIMS } from './clawd-frames'

export type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max' | 'ultra'
// One subagent: when its bud set out, when its agent ended, where it works.
export type BudTimes = { id: string; t0: number; t1?: number; slot: number }
export type SceneInput = {
  level: Level
  isWorking: boolean
  now: number // seconds
  buds: readonly BudTimes[]
  more: number // agents running past the buds drawn
  wide: boolean
  label: string
  ink: string
  from?: Level // the form before the last change
  changedAt?: number // when it changed, in seconds
}

export const K = 3 // CSS pixels to a Clawd pixel
export const H = 46 // rows of Clawd pixels: his tallest aura
const NARROW = 40
const WIDE = 74
const RIGHT = 19 // Clawd's feet, from the right edge
const CELL = 0.5 // one cell of the app's frames, in Clawd pixels
const TICK = 0.08 // Clawd's own frames, as the box sprite plays them
const FX = 1 / 3 // one pixelfx pixel, in Clawd pixels: one CSS pixel
const FADE = 0.72 // seconds one form's aura takes to give way to the next

// ---- what each form adds (from sprite.ts) ------------------------------------
const SHAKE: Record<Level, number> = { low: 0, medium: 0, high: 0, xhigh: 0.1, max: 0.18, ultra: 0.22 }
const TONE: Record<Level, string> = { low: '#ffcf8a', medium: '#ffd84d', high: '#ffcb3d', xhigh: '#ffcb3d', max: '#3d9dff', ultra: '#ff2448' }
const PULSE = 0.85 // Kioken's beat, in seconds
// The rim of light round Clawd in each form: its colour and strength.
const GLOW: Record<Level, { color: string; k: number } | undefined> = {
  low: undefined,
  medium: { color: '#ffd84d', k: 0.8 },
  high: { color: '#ffcb3d', k: 1.6 },
  xhigh: { color: '#ffcb3d', k: 1.6 },
  max: { color: '#3d9dff', k: 1.6 },
  ultra: { color: '#ff2448', k: 1.6 },
}
const TINT = { from: 0.48, by: 0.34 } // how red each beat flushes him

// ---- bud timings (from buds.ts) ----------------------------------------------
const S = 0.5 // a bud against Clawd
const EMERGE = 0.55
const FLY = 0.6
const LAND = 0.3
const IN = 8 / 12 // opening the laptop, at the app's 12 frames a second
const OUT = 8 / 12
const HOP = 0.32
const LEAP = 0.62 // the leap home: crouch, somersault, dive into his middle
const CROUCH = 0.12 // the crouch before it, at the end of the run
const RUN_STOP = 8 // Clawd pixels short of his side where the run ends
const GULP = 0.6 // Clawd's swallow, from the moment the bud is in
const RUN_SPEED = 19
export const FRONT = 4
export const VISIBLE = 6
export const SETTLED = EMERGE + FLY + LAND
const LAPTOP_IN = [3, 4, 4, 5, 6, 7, 8, 9]
const LAPTOP_LOOP = [10, 11, 12]
const LAPTOP_OUT = [13, 14, 15, 16, 17, 17, 18, 19]
const CRAB = [37, 38, 39, 40, 41, 42, 43, 44]
const STILL = ANIMS.Laptop[0] ?? 0

// What Clawd plays, a frame every tick: stands still a while, then one of the
// app's animations, in turn (as sprite.ts).
const PLAYLIST: number[] = []
for (const name of ['Laptop', 'Stretching', 'CrabWalking', 'Snooze'] as const) {
  for (let i = 0; i < 90; i++) PLAYLIST.push(STILL)
  PLAYLIST.push(...ANIMS[name])
}

// ---- helpers ------------------------------------------------------------------
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const smooth = (u: number) => {
  const v = clamp(u, 0, 1)
  return v * v * (3 - 2 * v)
}
const easeOutBack = (u: number) => {
  const v = clamp(u, 0, 1) - 1
  return 1 + 2.7 * v * v * v + 1.7 * v * v
}
const easeOutCubic = (u: number) => 1 - Math.pow(1 - clamp(u, 0, 1), 3)
const n2 = (v: number) => String(Math.round(v * 100) / 100)
const n3 = (v: number) => String(Math.round(v * 1000) / 1000)
const sec = (v: number) => `${n3(v)}s`
function hash(a: number, b = 0): number {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}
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
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// A drawing under way: the sheets it uses, and its markup.
type Doc = { used: Set<string>; out: string[] }
const sheetOf = (name: string): Sheet | undefined => SHEETS[name]
const idOf = (name: string) => 's' + name.replace(/[^a-z0-9]/gi, '_')
function defs(doc: Doc): string {
  return [...doc.used]
    .map(name => {
      const s = SHEETS[name]
      if (!s) return ''
      const rows = Math.ceil(s.n / s.cols)
      // The soft Pixi.js light scales smoothly; pixel art stays pixels.
      const look = ` style="image-rendering:${s.smooth ? 'auto' : 'pixelated'}"`
      return `<image id="${idOf(name)}" width="${s.cols * s.w}" height="${rows * s.h}" preserveAspectRatio="none"${look} href="data:image/${s.mime ?? 'png'};base64,${s.png}"/>`
    })
    .join('')
}
// Where frame i sits in its sheet: the sheet is shifted that far left and up
// behind a window the size of one frame (Chromium plays no SMIL on a viewBox).
const colOf = (s: Sheet, i: number) => -(i % s.cols) * s.w
const rowOf = (s: Sheet, i: number) => -Math.floor(i / s.cols) * s.h

// A frame sequence as one discrete viewBox animation: runs of one frame
// become one value, held for the run.
function frames(s: Sheet, seq: readonly number[], step: number, begin: number, repeat: boolean): string {
  const xs: string[] = []
  const ys: string[] = []
  const times: string[] = []
  const dur = seq.length * step
  for (let i = 0; i < seq.length; i++) {
    if (i > 0 && seq[i] === seq[i - 1]) continue
    xs.push(String(colOf(s, seq[i] ?? 0)))
    ys.push(String(rowOf(s, seq[i] ?? 0)))
    times.push(n3(i / seq.length))
  }
  if (xs.length === 1) return ''
  const tail = `calcMode="discrete" keyTimes="${times.join(';')}" dur="${sec(dur)}" begin="${sec(begin)}" ${repeat ? 'repeatCount="indefinite"' : 'fill="freeze"'}/>`
  let out = `<animate attributeName="x" values="${xs.join(';')}" ${tail}`
  if (ys.some(y => y !== '0')) out += `<animate attributeName="y" values="${ys.join(';')}" ${tail}`
  return out
}

// One cell of a sheet, its anchor at (x, y), `scale` Clawd pixels to the
// sheet's unit; `first` the frame shown before any animation, `anims` inside.
function cell(doc: Doc, name: string, x: number, y: number, scale: number, first: number, frameAnims: string, attrs = '', anims = ''): string {
  const s = sheetOf(name)
  if (!s) return ''
  doc.used.add(name)
  const k = scale / s.s
  return `<svg x="${n2(x + s.ox * scale)}" y="${n2(y + s.oy * scale)}" width="${n2(s.w * k)}" height="${n2(s.h * k)}" viewBox="0 0 ${s.w} ${s.h}" preserveAspectRatio="none" overflow="hidden"${attrs}><use href="#${idOf(name)}" x="${colOf(s, first)}" y="${rowOf(s, first)}">${frameAnims}</use>${anims}</svg>`
}

// A one-shot effect: hidden until it starts, gone once it ends.
function effect(doc: Doc, name: string, x: number, y: number, begin: number, flip = false): string {
  const s = sheetOf(name)
  if (!s) return ''
  const seq = Array.from({ length: s.n }, (_, i) => i)
  const dur = s.n / s.fps
  const show = `<set attributeName="visibility" to="visible" begin="${sec(begin)}" dur="${sec(dur)}"/>`
  const inner = cell(doc, name, 0, 0, FX, 0, frames(s, seq, 1 / s.fps, begin, false), ' visibility="hidden"', show)
  return `<g transform="translate(${n2(x)} ${n2(y)})${flip ? ' scale(-1 1)' : ''}">${inner}</g>`
}

// A sampled path as animateTransform values: `f` gives the value at a time
// from the start, over `dur` seconds.
function sampled(type: 'translate' | 'scale', f: (u: number) => readonly [number, number], dur: number, begin: number, hz = 30): string {
  const n = Math.max(2, Math.ceil(dur * hz))
  const values: string[] = []
  for (let i = 0; i <= n; i++) {
    const [a, b] = f((i / n) * dur)
    values.push(`${n2(a)} ${n2(b)}`)
  }
  return `<animateTransform attributeName="transform" type="${type}" values="${values.join(';')}" dur="${sec(dur)}" begin="${sec(begin)}" fill="freeze"/>`
}

// The same for one number (a rotation in degrees).
function sampled1(type: 'rotate', f: (u: number) => number, dur: number, begin: number, hz = 30): string {
  const n = Math.max(2, Math.ceil(dur * hz))
  const values: string[] = []
  for (let i = 0; i <= n; i++) values.push(n2(f((i / n) * dur)))
  return `<animateTransform attributeName="transform" type="${type}" values="${values.join(';')}" dur="${sec(dur)}" begin="${sec(begin)}" fill="freeze"/>`
}

// ---- the scene -------------------------------------------------------------------

export type Geo = { W: number; cx: number; ground: number }
export function geoOf(wide: boolean): Geo {
  const W = wide ? WIDE : NARROW
  return { W, cx: W - RIGHT, ground: H }
}
const sideOf = (g: Geo) => ({ x: g.cx - 6.2, y: g.ground - 4.4 }) // his left arm
function slotOf(g: Geo, i: number) {
  return i < FRONT ? { x: g.cx - 25 - i * 7.2, y: g.ground } : { x: g.cx - 28.6 - (i - FRONT) * 7.2, y: g.ground - 1.7 }
}

// When a bud that set out at t0 and whose agent ended at t1 is back inside
// Clawd, from t1.
export function homeAt(b: BudTimes, g: Geo): number {
  if (b.t1 === undefined) return Infinity
  const slot = slotOf(g, b.slot)
  const side = sideOf(g)
  const start = Math.max(b.t1, b.t0 + SETTLED + IN)
  return start + OUT + HOP + Math.max(0, slot.x - (side.x - RUN_STOP)) / RUN_SPEED + CROUCH + LEAP
}

// One bud: its walk out, its work, and (once its agent ended) its walk home.
function bud(doc: Doc, b: BudTimes, g: Geo, now: number, fx: number[]): { home?: number } {
  const slot = slotOf(g, b.slot)
  const side = sideOf(g)
  const back = b.slot >= FRONT
  const flip = hash(b.slot, Math.round(b.t0 * 10)) < 0.5
  const t0 = b.t0 - now
  // Out: swell from his arm, sail over spinning, land with a squash.
  const pos = (u: number): readonly [number, number] => {
    if (u < EMERGE) return [side.x - 1.2 * smooth(u / EMERGE), side.y]
    if (u < EMERGE + FLY) {
      const k = (u - EMERGE) / FLY
      const e = easeOutCubic(k)
      const x0 = side.x - 1.2
      return [x0 + (slot.x - x0) * e, side.y + (slot.y - side.y) * smooth(k) - 7 * Math.sin(Math.PI * k)]
    }
    return [slot.x, slot.y]
  }
  const size = (u: number): readonly [number, number] => {
    if (u < EMERGE) {
      const k = u / EMERGE
      const s = Math.max(0.01, easeOutBack(k))
      const sy = 1 + 0.1 * Math.sin(k * 10) * (1 - k)
      return [s * (2 - sy), s * sy]
    }
    if (u < EMERGE + FLY) {
      const k = (u - EMERGE) / FLY
      const turn = Math.cos(smooth(k) * Math.PI * 2)
      return [(flip ? -1 : 1) * Math.sign(turn || 1) * Math.max(0.12, Math.abs(turn)) * 0.94, 1.06]
    }
    const k = Math.min(1, (u - EMERGE - FLY) / LAND)
    const sy = 1 - 0.3 * Math.exp(-k * 4) * Math.cos(k * 10)
    return [2 - sy, sy]
  }
  let move = sampled('translate', pos, SETTLED, t0)
  let squash = sampled('scale', size, SETTLED, t0)
  // Frames: still while it travels, then the laptop opens and it types.
  const s = sheetOf('body.low')
  let seqs = ''
  if (s) {
    const seed = hash(b.slot, 7)
    const loop = [0, 1, 2].map(i => LAPTOP_LOOP[(i + Math.floor(seed * 3)) % 3] ?? 10)
    seqs += frames(s, LAPTOP_IN, 1 / 12, t0 + SETTLED, false)
    seqs += frames(s, [...loop, loop[0] ?? 10], 1 / 12, t0 + SETTLED + IN, true)
  }
  let home: number | undefined
  let hide = ''
  let spin = ''
  let glow = ''
  if (b.t1 !== undefined && s) {
    // Home: pack up, hop round to face him, run back, crouch, then a
    // somersaulting leap that dives into his middle, glowing white-hot as it
    // goes in and shrinking away inside him.
    const start = Math.max(b.t1, b.t0 + SETTLED + IN) - now
    const runFrom = slot.x
    const runTo = side.x - RUN_STOP
    const run = Math.max(0, runFrom - runTo) / RUN_SPEED
    const leapAt = OUT + HOP + run + CROUCH
    const total = leapAt + LEAP
    const target = { x: g.cx - 0.5, y: g.ground - 2.2 } // its feet, so its middle meets his
    const at = (u: number): readonly [number, number] => {
      if (u < OUT) return [slot.x, slot.y]
      if (u < OUT + HOP) return [slot.x, slot.y - 2.6 * Math.sin((Math.PI * (u - OUT)) / HOP)]
      if (u < OUT + HOP + run) {
        const k = (u - OUT - HOP) / Math.max(0.001, run)
        return [runFrom + (runTo - runFrom) * smooth(Math.min(1, k * 1.08)), slot.y]
      }
      if (u < leapAt) return [runTo, slot.y]
      const k = (u - leapAt) / LEAP
      const e = 1 - Math.pow(1 - k, 1.6) // quick off the ground, slowing as it dives
      return [runTo + (target.x - runTo) * e, slot.y + (target.y - slot.y) * e - 10 * Math.sin(Math.PI * Math.min(1, k * 1.05))]
    }
    const sz = (u: number): readonly [number, number] => {
      if (u < OUT) return [1, 1]
      if (u < OUT + HOP) {
        const k = (u - OUT) / HOP
        const sy = k < 0.3 ? 1 - 0.22 * Math.sin((k / 0.3) * Math.PI) : 1.08
        return [-(2 - sy), sy]
      }
      if (u < OUT + HOP + run) return [-1, 1]
      if (u < leapAt) {
        // The crouch: down and wide, ready to spring.
        const k = (u - OUT - HOP - run) / CROUCH
        const sy = 1 - 0.32 * Math.sin((Math.PI / 2) * k)
        return [-(2 - sy), sy]
      }
      const k = (u - leapAt) / LEAP
      // Stretched along the leap, then drawn in to nothing as it enters him.
      const stretch = k < 0.5 ? 1 + 0.22 * Math.sin(Math.PI * k * 2) : 1
      const shrink = 1 - smooth((k - 0.55) / 0.45) * 0.96
      return [(-1 / Math.sqrt(stretch)) * shrink, stretch * shrink]
    }
    const turn = (u: number) => (u < leapAt ? 0 : 360 * easeOutCubic((u - leapAt) / LEAP))
    move += sampled('translate', at, total, start)
    squash += sampled('scale', sz, total, start)
    spin = sampled1('rotate', turn, total, start)
    const crab = Array.from({ length: Math.max(1, Math.ceil(run * 12)) }, (_, i) => CRAB[i % CRAB.length] ?? 37)
    const still = Math.max(1, Math.round(HOP * 12))
    const leap = Math.max(1, Math.round((CROUCH + LEAP) * 12))
    seqs += frames(s, [...LAPTOP_OUT, ...Array<number>(still).fill(STILL), ...crab, ...Array<number>(leap).fill(STILL)], 1 / 12, start, false)
    home = start + total
    hide = `<set attributeName="visibility" to="hidden" begin="${sec(home)}"/>`
    // White-hot as it dives in.
    const lit = start + leapAt + LEAP * 0.35
    glow = `<animate attributeName="opacity" values="0;1" dur="${sec(LEAP * 0.5)}" begin="${sec(lit)}" fill="freeze"/>`
    fx.push(home + now)
  }
  const body = cell(doc, 'body.low', -15 * CELL * S, 0, S, STILL, seqs)
  const hot = glow ? `<g opacity="0" filter="url(#budlit)">${glow}${cell(doc, 'body.low', -15 * CELL * S, 0, S, STILL, seqs)}</g>` : ''
  // Spun about its middle, not its feet.
  const mid = 3.4
  const spun = spin ? `<g transform="translate(0 ${-mid})"><g>${spin}<g transform="translate(0 ${mid})">${body}${hot}</g></g></g>` : body
  // Hidden until it swells out, then shown; back-row buds a touch dimmer.
  const show = `<set attributeName="visibility" to="visible" begin="${sec(t0)}"/>`
  doc.out.push(`<g visibility="hidden"${back ? ' opacity="0.78"' : ''}>${show}${hide}<g transform="translate(${n2(slot.x)} ${n2(slot.y)})">${move}<g>${squash}${spun}</g></g></g>`)
  return { home }
}

// Keeps each subagent's times as the agents running change: a new one sets
// out (a volley of them a beat apart), one that ended heads home (the same),
// and one back inside Clawd is dropped.
const SPAWN_GAP = 0.32
const HOME_GAP = 0.2
export function track(list: readonly BudTimes[], ids: readonly string[], now: number): BudTimes[] {
  const g = geoOf(true)
  const want = new Set(ids)
  let lastEnd = Math.max(-Infinity, ...list.map(b => b.t1 ?? -Infinity))
  const next = list.map(b => {
    if (b.t1 !== undefined || want.has(b.id)) return b
    const t1 = Math.max(now, lastEnd + HOME_GAP)
    lastEnd = t1
    return { ...b, t1 }
  })
  const kept = next.filter(b => b.t1 === undefined || (b.slot >= 0 && homeAt(b, g) + 1 > now))
  let lastStart = Math.max(-Infinity, ...kept.map(b => b.t0))
  for (const id of ids) {
    if (kept.some(b => b.id === id)) continue
    const taken = new Set(kept.map(b => b.slot))
    let slot = -1
    for (let i = 0; i < VISIBLE; i++) if (!taken.has(i)) {
      slot = i
      break
    }
    const t0 = Math.max(now, lastStart + SPAWN_GAP)
    if (slot >= 0) lastStart = t0
    kept.push({ id, t0, slot })
  }
  return kept
}
// Agents running beyond the buds drawn.
export const moreOf = (list: readonly BudTimes[]) => list.filter(b => b.slot < 0 && b.t1 === undefined).length

// The whole drawing, as Svgs stacked bottom to top (each holds at most
// 131,072 characters): the aura (and, while forms change, the old one), then
// Clawd with his buds and the light in front of him, then the effects.
export type Scene = { width: number; height: number; layers: string[] }
const RANK: Record<Level, number> = { low: 0, medium: 1, high: 2, xhigh: 3, max: 4, ultra: 5 }
export function scene(input: SceneInput): Scene {
  const g = geoOf(input.wide)
  const { W, cx, ground } = g
  const now = input.now
  const lv = input.level
  const doc: Doc = { used: new Set(), out: [] }
  const fxDoc: Doc = { used: new Set(), out: [] }
  const auras: Doc[] = []

  // Loops share one clock, so a redraw picks each up where it was.
  const loopBegin = (dur: number) => -(now % dur)
  const loopOf = (d: Doc, name: string) => {
    const s = sheetOf(name)
    if (!s) return ''
    return cell(d, name, cx, ground, 1, 0, frames(s, Array.from({ length: s.n }, (_, i) => i), 1 / s.fps, loopBegin(s.n / s.fps), true))
  }

  // When each bud on screen gets home (Infinity while it works).
  const visible = input.buds.filter(b => b.slot >= 0 && b.slot < VISIBLE)
  const comingHome = visible.map(b => homeAt(b, g)).filter(t => t < Infinity)
  // The aura flares up for a moment as each one goes in.
  const flares = comingHome
    .map(t => `<animateTransform attributeName="transform" type="scale" values="1 1;1.16 1.12;0.98 0.99;1 1" keyTimes="0;0.25;0.7;1" dur="0.7s" begin="${sec(t - now - 0.04)}" additive="sum"/>`)
    .join('')

  // Behind him: the Pixi.js aura; for a moment after a change, the old one
  // fading as the new one grows.
  const since = input.changedAt === undefined ? Infinity : now - input.changedAt
  const fading = input.from !== undefined && input.from !== lv && since < FADE
  const aura = (form: Level, fade: '' | 'in' | 'out') => {
    const d: Doc = { used: new Set(), out: [] }
    const art = loopOf(d, `pixi.behind.${form}`)
    if (!art) return
    const ease = fade ? `<animate attributeName="opacity" values="${fade === 'in' ? '0;1' : '1;0'}" dur="${sec(FADE)}" begin="${sec(-since)}" fill="freeze"/>` : ''
    const flared = flares ? `<g transform="translate(${n2(cx)} ${n2(ground)})"><g>${flares}<g transform="translate(${n2(-cx)} ${n2(-ground)})">${art}</g></g></g>` : art
    d.out.push(fade ? `<g opacity="${fade === 'in' ? 0 : 1}">${ease}${flared}</g>` : flared)
    auras.push(d)
  }
  if (fading && input.from) aura(input.from, 'out')
  aura(lv, fading ? 'in' : '')

  // The back row of buds stands behind him.
  const homes: number[] = []
  // A bud diving home glows white-hot.
  if (comingHome.length) doc.out.push('<filter id="budlit"><feFlood flood-color="#fff8ec"/><feComposite in2="SourceAlpha" operator="in"/></filter>')
  for (const b of visible.filter(b => b.slot >= FRONT)) bud(doc, b, g, now, homes)

  // Clawd: his frames, the shake of the strong forms, Kioken's red flush,
  // and a gulp (a squash and a flash) as each bud comes home.
  const body = sheetOf(`body.${lv}`)
  if (body) {
    const playDur = PLAYLIST.length * TICK
    const anim = frames(body, PLAYLIST, TICK, loopBegin(playDur), true)
    const left = cx - 15 * CELL
    let inner = cell(doc, `body.${lv}`, left, ground, 1, STILL, anim)
    if (lv === 'ultra' && sheetOf('body.ultra.tint')) {
      // In step with the baked aura's surges: its loop starts 3 s into the
      // Pixi.js run (see lab/pixi-preview/shoot-bake.js).
      const n = 64
      const vals = Array.from({ length: n + 1 }, (_, i) => n2(TINT.from + TINT.by * Math.exp(-(((3 + i * 0.04) % PULSE) / PULSE) * 5)))
      inner += cell(doc, 'body.ultra.tint', left, ground, 1, STILL, anim, ' opacity="0.6"').replace(
        '</svg>',
        `<animate attributeName="opacity" values="${vals.join(';')}" dur="${sec(n * 0.04)}" begin="${sec(loopBegin(n * 0.04))}" repeatCount="indefinite"/></svg>`,
      )
    }
    const shake = SHAKE[lv]
    let jitter = ''
    if (shake) {
      const vals = Array.from({ length: 32 }, (_, i) => `${n2((hash(i, 91) - 0.5) * 2 * shake)} ${n2(-hash(i, 92) * shake)}`)
      jitter = `<animateTransform attributeName="transform" type="translate" calcMode="discrete" values="${vals.join(';')}" dur="${sec(32 * TICK)}" begin="${sec(loopBegin(32 * TICK))}" repeatCount="indefinite"/>`
    }
    // Each bud's homecoming, if it falls in this drawing.
    const gulps: string[] = []
    const flashes: string[] = []
    const leans: string[] = []
    for (const t of comingHome) {
      const b = t - now
      // He leans in to catch it, then swallows: a deep squash, a stretch up,
      // and a wobble that settles.
      leans.push(`<animateTransform attributeName="transform" type="translate" values="0 0;-0.9 0.3;0 0" keyTimes="0;0.6;1" dur="0.34s" begin="${sec(b - 0.3)}" additive="sum"/>`)
      gulps.push(`<animateTransform attributeName="transform" type="scale" values="1 1;1.2 0.8;0.9 1.14;1.05 0.96;0.98 1.02;1 1" keyTimes="0;0.16;0.4;0.62;0.82;1" dur="${sec(GULP)}" begin="${sec(b - 0.02)}" additive="sum"/>`)
      flashes.push(`<animate attributeName="opacity" values="0;0.85;0.35;0" keyTimes="0;0.15;0.5;1" dur="0.5s" begin="${sec(b)}"/>`)
    }
    let flash = ''
    if (flashes.length) {
      const tone = mix(TONE[lv], '#ffffff', 0.45)
      doc.out.push(`<filter id="flash"><feFlood flood-color="${tone}"/><feComposite in2="SourceAlpha" operator="in"/></filter>`)
      // On a group round the frame's window, so only the frame shown is lit.
      flash = `<g opacity="0" filter="url(#flash)">${flashes.join('')}${cell(doc, `body.${lv}`, left, ground, 1, STILL, anim)}</g>`
    }
    // A rim of light in the aura's colour, as the Pixi.js glow filter draws it.
    const rim = GLOW[lv]
    if (rim) {
      doc.out.push(
        `<filter id="rim" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="0.9"/><feComponentTransfer result="a"><feFuncA type="linear" slope="${rim.k}"/></feComponentTransfer><feFlood flood-color="${rim.color}"/><feComposite operator="in" in2="a" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,
      )
    }
    const lit = rim ? ' filter="url(#rim)"' : ''
    doc.out.push(
      `<g>${jitter}<g>${leans.join('')}<g transform="translate(${n2(cx)} ${n2(ground)})"><g>${gulps.join('')}<g transform="translate(${n2(-cx)} ${n2(-ground)})"><g${lit}>${inner}</g>${flash}</g></g></g></g></g>`,
    )
  }

  // In front: the Pixi.js embers, twinkles and lightning; as he powers up,
  // its flash and burst; then the front row of buds.
  doc.out.push(loopOf(doc, `pixi.front.${lv}`))
  const ups = sheetOf(`pixi.up.${lv}`)
  if (ups && input.from !== undefined && RANK[lv] > RANK[input.from] && since < ups.n / ups.fps + 0.5) {
    const seq = Array.from({ length: ups.n }, (_, i) => i)
    const show = `<set attributeName="visibility" to="visible" begin="${sec(-since)}" dur="${sec(ups.n / ups.fps)}"/>`
    doc.out.push(cell(doc, `pixi.up.${lv}`, cx, ground, 1, 0, frames(ups, seq, 1 / ups.fps, -since, false), ' visibility="hidden"', show))
  }
  for (const b of visible.filter(b => b.slot < FRONT)) bud(doc, b, g, now, homes)

  // The effects: a puff of smoke as each bud swells out, a spark as it gets home.
  const side = sideOf(g)
  for (const b of visible) {
    if (now - b.t0 < 2) fxDoc.out.push(effect(fxDoc, 'fx.poof', side.x - 1, side.y + 2.4, b.t0 - now))
  }
  // A bud going home: light drawn in to his middle just before, then a
  // ring of light out from it and sparks either side.
  const tone = TONE[lv]
  const core = { x: cx - 0.5, y: ground - 5.6 }
  for (const t of homes) {
    const b = t - now
    if (b < -1) continue
    for (let i = 0; i < 10; i++) {
      const ang = hash(i, Math.round(t * 10)) * Math.PI * 2
      const r = 6 + hash(i + 20, Math.round(t * 10)) * 5
      const dx = Math.cos(ang) * r
      const dy = Math.sin(ang) * r * 0.8
      const z = 0.5 + hash(i + 40, 3) * 0.5
      const c = i % 3 === 0 ? '#ffffff' : mix(tone, '#ffffff', 0.35)
      const d0 = b - 0.34 + hash(i + 60, 5) * 0.08
      fxDoc.out.push(
        `<rect x="${n2(core.x - z / 2)}" y="${n2(core.y - z / 2)}" width="${n2(z)}" height="${n2(z)}" fill="${c}" opacity="0"><animateTransform attributeName="transform" type="translate" values="${n2(dx)} ${n2(dy)};0 0" keySplines="0.55 0 1 0.45" calcMode="spline" keyTimes="0;1" dur="0.34s" begin="${sec(d0)}" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.2;0.85;1" dur="0.34s" begin="${sec(d0)}" fill="freeze"/></rect>`,
      )
    }
    const ring = mix(tone, '#ffffff', 0.5)
    fxDoc.out.push(
      `<ellipse cx="${n2(core.x)}" cy="${n2(core.y)}" rx="2" ry="1.7" fill="none" stroke="${ring}" stroke-width="1.4" opacity="0" shape-rendering="geometricPrecision"><animate attributeName="rx" values="2;17" keySplines="0.2 0.7 0.4 1" calcMode="spline" keyTimes="0;1" dur="0.55s" begin="${sec(b)}" fill="freeze"/><animate attributeName="ry" values="1.7;13" keySplines="0.2 0.7 0.4 1" calcMode="spline" keyTimes="0;1" dur="0.55s" begin="${sec(b)}" fill="freeze"/><animate attributeName="stroke-width" values="1.6;0.2" dur="0.55s" begin="${sec(b)}" fill="freeze"/><animate attributeName="opacity" values="0;0.95;0" keyTimes="0;0.1;1" dur="0.55s" begin="${sec(b)}" fill="freeze"/></ellipse>`,
    )
    const spark = lv === 'ultra' ? 'fx.spark.ultra' : 'fx.spark'
    fxDoc.out.push(effect(fxDoc, spark, core.x - 2, core.y + 1, b + 0.03, true))
    fxDoc.out.push(effect(fxDoc, spark, core.x + 2, core.y + 1, b + 0.06))
  }

  // How many agents run past the buds drawn. (No effort label: Clawd alone.)
  if (input.more > 0) {
    doc.out.push(
      `<text x="1" y="${n2(ground - 0.6)}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="4.2" fill="${input.ink}">+${input.more}</text>`,
    )
  }

  const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * K}" height="${H * K}" shape-rendering="crispEdges">`
  const svg = (d: Doc) => `${open}<defs>${defs(d)}</defs>${d.out.join('')}</svg>`
  const layers = [...auras.map(svg), svg(doc)]
  if (fxDoc.out.length) layers.push(svg(fxDoc))
  return { width: W * K, height: H * K, layers }
}
