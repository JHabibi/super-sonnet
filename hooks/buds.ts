import { BOX, FRAMES } from './clawd-frames'
import { type Effect, type EffectName, drawEffects, spawnEffect, stepEffects } from './fx'

// Subagents as little Clawds, plain ones, whatever form the big one is in.
// Each one swells out of Clawd's left arm with a flash, snaps free and spins
// off to his left, lands in a puff of dust and opens its own laptop. When its
// subagent finishes it packs up, hops, runs home, leaps into his side and is
// absorbed: he gulps, and a burst of light in his form's colour goes off.
// The flash, the dust and the burst are pixelfx effects (see fx.ts).
//
// Everything here is in Clawd pixels (see sprite.ts), simulated in fixed steps
// so that it plays the same at any frame rate.

export type Put = (x: number, y: number, w: number, h: number, color: string) => void
export type Pose = { dx: number; sx: number; sy: number; flash: number }
export type Look = { tone: string; lit: number }

type State = 'queued' | 'emerge' | 'fly' | 'land' | 'work' | 'pack' | 'hop' | 'run' | 'leap' | 'gone'
type Bud = {
  id: string
  state: State
  at: number // when the state began, in seconds
  x: number
  y: number
  fromX: number
  fromY: number
  toX: number
  toY: number
  slot: number
  done: boolean
  seed: number
}
type Puff = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; color: string; spark: boolean }
type Ring = { x: number; y: number; age: number; life: number; reach: number }
type Kick = { at: number; kind: 'spit' | 'gulp' }

export type Buds = {
  list: Bud[]
  puffs: Puff[]
  rings: Ring[]
  kicks: Kick[]
  fx: Effect[]
  t: number
  nextSpawnAt: number
  nextLeapAt: number
  rnd: number
}

const CELL = 0.5 // one cell of the app's frames, in Clawd pixels
const S = 0.5 // a bud's size against Clawd
const STEP = 0.02 // simulation step, in seconds
const FPS = 12 // the app's frame rate for Clawd's own animations
const STILL = 0
const LAPTOP_IN = [3, 4, 4, 5, 6, 7, 8, 9]
const LAPTOP_LOOP = [10, 11, 12]
const LAPTOP_OUT = [13, 14, 15, 16, 17, 17, 18, 19]
const CRAB = [37, 38, 39, 40, 41, 42, 43, 44]
const INK = ['', '#d97757', '#be694d', '#141413', '#8b8b8b', '#d97757']

// Timings, in seconds.
const EMERGE = 0.55
const FLY = 0.6
const LAND = 0.3
const HOP = 0.32
const LEAP = 0.4
const SPAWN_GAP = 0.32 // a parallel launch reads as a quick volley
const LEAP_GAP = 0.2
const RUN_SPEED = 19 // Clawd pixels a second

export const FRONT = 4 // buds in the front row
export const BACK = 2 // and behind it
export const VISIBLE = FRONT + BACK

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
    const v = Math.round(va + (vb - va) * clamp(k, 0, 1))
    out += (v < 16 ? '0' : '') + v.toString(16)
  }
  return out
}
function alpha(hex: string, a: number): string {
  const v = Math.round(clamp(a, 0, 1) * 255)
  return hex.slice(0, 7) + (v < 16 ? '0' : '') + v.toString(16)
}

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

export function makeBuds(): Buds {
  return { list: [], puffs: [], rings: [], kicks: [], fx: [], t: 0, nextSpawnAt: 0, nextLeapAt: 0, rnd: 1 }
}

export const isBusy = (w: Buds) => w.list.length > 0 || w.puffs.length > 0 || w.rings.length > 0 || w.kicks.length > 0 || w.fx.length > 0

// Where things stand, from where Clawd stands.
type Geo = { cx: number; ground: number }
const sideOf = (g: Geo) => ({ x: g.cx - 6.2, y: g.ground - 4.4 }) // his left arm
function slotOf(g: Geo, i: number) {
  return i < FRONT
    ? { x: g.cx - 25 - i * 7.2, y: g.ground, back: false }
    : { x: g.cx - 28.6 - (i - FRONT) * 7.2, y: g.ground - 1.7, back: true }
}

const rand = (w: Buds) => hash(w.rnd++, 313)

// The agents running now, as the hooks module last said: a bud for each new
// one, and the ones that went away head home.
export function syncAgents(w: Buds, ids: readonly string[], still: boolean, g: Geo) {
  const want = new Set(ids)
  for (const b of w.list) {
    if (b.done || want.has(b.id)) continue
    // Never seen: it is simply dropped.
    if (b.state === 'queued' || still) b.state = 'gone'
    else b.done = true
  }
  const known = new Set(w.list.filter(b => !b.done && b.state !== 'gone').map(b => b.id))
  for (const id of ids) {
    if (known.has(id)) continue
    const b: Bud = { id, state: 'queued', at: w.t, x: 0, y: 0, fromX: 0, fromY: 0, toX: 0, toY: 0, slot: -1, done: false, seed: hash(w.rnd++, 77) }
    w.list.push(b)
    if (still) {
      const slot = slotOf(g, Math.min(VISIBLE - 1, w.list.filter(x => x.state === 'work').length))
      Object.assign(b, { state: 'work', x: slot.x, y: slot.y, toX: slot.x, toY: slot.y })
    }
  }
  w.list = w.list.filter(b => b.state !== 'gone')
}

// How many agents run beyond what is drawn.
export function hidden(w: Buds): number {
  return Math.max(0, w.list.filter(b => !b.done).length - VISIBLE)
}

const out = (b: Bud) => b.state !== 'queued' && b.state !== 'gone'
const settled = (b: Bud) => out(b) && !b.done && (b.state === 'land' || b.state === 'work' || b.state === 'fly' || b.state === 'emerge')

function dust(w: Buds, x: number, y: number, n: number) {
  for (let i = 0; i < n; i++) {
    const s = rand(w) < 0.5 ? -1 : 1
    w.puffs.push({ x: x + s * rand(w) * 1.4, y: y - 0.3, vx: s * (3 + rand(w) * 5), vy: -(1 + rand(w) * 2.2), age: 0, life: 0.4 + rand(w) * 0.3, size: 0.45 + rand(w) * 0.35, color: '#b9ad9d', spark: false })
  }
}
function sparks(w: Buds, x: number, y: number, n: number, color: string, speed: number) {
  for (let i = 0; i < n; i++) {
    const a = rand(w) * Math.PI * 2
    const v = speed * (0.45 + rand(w) * 0.75)
    w.puffs.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.75 - 3, age: 0, life: 0.35 + rand(w) * 0.4, size: 0.3 + rand(w) * 0.3, color: i % 4 === 0 ? '#ffffff' : color, spark: true })
  }
}

// pixelfx effects cost boxes, so a few run at once: past that, a small one is
// skipped (and plain sparks stand in), and the homecoming burst bumps the oldest.
const MAX_FX = 2
// An effect's ramp in the form's colour, dark to white.
const rampOf = (tone: string) => [mix(tone, '#000000', 0.75), mix(tone, '#000000', 0.4), tone, mix(tone, '#ffffff', 0.45), '#ffffff']
function effect(w: Buds, name: EffectName, x: number, y: number, px: number, step: number, tone: string | undefined, must = false): boolean {
  if (w.fx.length >= MAX_FX) {
    if (!must) return false
    w.fx.shift()
  }
  w.fx.push(spawnEffect(name, x, y, px, step, tone ? { palette: rampOf(tone) } : {}))
  return true
}

function set(b: Bud, s: State, t: number) {
  b.state = s
  b.at = t
}

// Advances the simulation to time `t`, in fixed steps.
export function stepBuds(w: Buds, t: number, g: Geo, look: Look) {
  if (t - w.t > 1) w.t = t - 1 // after a long pause, skip ahead
  while (w.t + STEP <= t + 1e-9) {
    w.t += STEP
    tick(w, w.t, g, look)
  }
}

function tick(w: Buds, t: number, g: Geo, look: Look) {
  const dt = STEP
  const side = sideOf(g)
  const spark = look.lit > 0 ? look.tone : '#ffd9b0'

  // Start the next bud when there is room in the rows and its turn has come.
  const staying = w.list.filter(settled)
  const next = w.list.find(b => b.state === 'queued' && !b.done)
  if (next && t >= w.nextSpawnAt && staying.length < VISIBLE) {
    set(next, 'emerge', t)
    next.x = side.x
    next.y = side.y
    w.nextSpawnAt = t + SPAWN_GAP
  }

  for (const b of w.list) {
    const u = t - b.at
    switch (b.state) {
      case 'emerge': {
        // It swells out of his arm, pushing a little further left as it grows.
        const k = u / EMERGE
        b.x = side.x - 2.2 * smooth(k)
        b.y = side.y + 1.6 * smooth(k)
        if (k >= 1) {
          set(b, 'fly', t)
          b.fromX = b.x
          b.fromY = b.y
          w.kicks.push({ at: t, kind: 'spit' })
          if (!effect(w, 'poof', b.x + 0.8, b.y + 1.2, 0.11, 4, undefined)) sparks(w, b.x + 0.8, b.y - 1.6, 9, spark, 9)
        }
        break
      }
      case 'fly': {
        const k = clamp(u / FLY, 0, 1)
        b.x = b.fromX + (b.toX - b.fromX) * easeOutCubic(k * 0.35 + k * 0.65 * k)
        const arc = 5.5 + Math.abs(b.toX - b.fromX) * 0.14
        b.y = b.fromY + (b.toY - b.fromY) * k - arc * 4 * k * (1 - k)
        if (k >= 1) {
          set(b, 'land', t)
          b.x = b.toX
          b.y = b.toY
          dust(w, b.x, b.y, 8)
        }
        break
      }
      case 'land':
        if (u >= LAND) set(b, 'work', t)
        break
      case 'work':
        // Even a quick agent shows its laptop open for a moment.
        if (b.done && u > 0.7) set(b, 'pack', t)
        break
      case 'pack':
        if (u >= LAPTOP_OUT.length / FPS) set(b, 'hop', t)
        break
      case 'hop':
        b.y = b.toY - 2 * Math.sin(Math.PI * clamp(u / HOP, 0, 1))
        if (u >= HOP) {
          set(b, 'run', t)
          b.y = b.toY
        }
        break
      case 'run': {
        // Home along the ground, then a leap when it is close and its turn.
        const stop = side.x - 7
        b.x = Math.min(stop, b.x + RUN_SPEED * dt * smooth(u / 0.15 + 0.2))
        b.y = b.toY - Math.abs(Math.sin(u * 15)) * 0.45
        if (b.x >= stop && t >= w.nextLeapAt) {
          set(b, 'leap', t)
          b.fromX = b.x
          b.fromY = b.toY
          w.nextLeapAt = t + LEAP_GAP
        }
        break
      }
      case 'leap': {
        const k = clamp(u / LEAP, 0, 1)
        const tx = side.x + 2.6
        const ty = side.y + 0.6
        b.x = b.fromX + (tx - b.fromX) * k
        b.y = b.fromY + (ty - b.fromY) * k - 5 * 4 * k * (1 - k)
        if (k >= 1) {
          set(b, 'gone', t)
          // The end: he gulps, a ring goes out and sparks fly.
          w.kicks.push({ at: t, kind: 'gulp' })
          effect(w, 'hitSpark', side.x + 0.5, side.y + 1, 0.3, 3, look.tone, true)
          sparks(w, side.x + 1, side.y, 8, spark, 11)
        }
        break
      }
    }
  }

  // Buds that stay slide along to close the gaps, front row first.
  let i = 0
  for (const b of w.list) {
    if (!settled(b)) continue
    const slot = slotOf(g, i++)
    b.slot = i - 1
    b.toX = slot.x
    b.toY = slot.y
    if (b.state === 'work' || b.state === 'land') {
      const d = b.toX - b.x
      b.x += Math.sign(d) * Math.min(Math.abs(d), 10 * dt)
      b.y += (b.toY - b.y) * Math.min(1, dt * 12)
    }
  }
  w.list = w.list.filter(b => b.state !== 'gone')

  for (let j = w.puffs.length - 1; j >= 0; j--) {
    const p = w.puffs[j]
    if (!p) continue
    p.age += dt
    if (p.age >= p.life) {
      w.puffs.splice(j, 1)
      continue
    }
    p.vx *= Math.exp(-3.5 * dt)
    p.vy += (p.spark ? 9 : -1.5) * dt
    p.x += p.vx * dt
    p.y = Math.min(g.ground - p.size * 0.5, p.y + p.vy * dt)
  }
  for (let j = w.rings.length - 1; j >= 0; j--) {
    const r = w.rings[j]
    if (!r) continue
    r.age += dt
    if (r.age >= r.life) w.rings.splice(j, 1)
  }
  w.kicks = w.kicks.filter(k => t - k.at < 1)
  w.fx = stepEffects(w.fx, dt)
}

// How Clawd himself moves: he leans away as one swells out, recoils as he
// spits it out, and gulps as one comes home, with a flash of colour.
export function poseOf(w: Buds): Pose {
  const t = w.t
  const pose: Pose = { dx: 0, sx: 1, sy: 1, flash: 0 }
  for (const b of w.list) {
    if (b.state !== 'emerge') continue
    const k = smooth((t - b.at) / EMERGE)
    pose.dx += 0.45 * k
    pose.sx *= 1 + 0.05 * k
    pose.sy *= 1 - 0.04 * k
  }
  for (const kk of w.kicks) {
    const s = t - kk.at
    const wob = Math.exp(-s * 7) * Math.cos(s * 26)
    if (kk.kind === 'spit') {
      pose.dx += 0.7 * Math.exp(-s * 6)
      pose.sy *= 1 + 0.1 * wob
      pose.sx *= 1 - 0.07 * wob
    } else {
      pose.sy *= 1 - 0.15 * wob
      pose.sx *= 1 + 0.11 * wob
      pose.dx += 0.5 * Math.exp(-s * 8)
      pose.flash = Math.max(pose.flash, Math.exp(-s * 6))
    }
  }
  return pose
}

// One little Clawd, feet at (x, y): its frame scaled, squashed, mirrored and
// turned in quarter turns about its middle.
function drawBud(put: Put, frame: number, x: number, y: number, size: number, sx: number, sy: number, quarter: number, ink: string[]) {
  const c = CELL * size
  const half = (BOX.height - 7) * c * 0.5 // the middle of its body, above the feet
  const q = ((quarter % 4) + 4) % 4
  const place = (lx: number, ly: number, lw: number, lh: number, color: string) => {
    // Local: x from the feet's centre, y up from the feet (negative is up).
    let rx = lx
    let ry = ly + half
    let rw = lw
    let rh = lh
    for (let i = 0; i < q; i++) {
      // A quarter turn anticlockwise about the middle.
      const nx = ry
      const ny = -(rx + rw)
      rx = nx
      ry = ny
      const tw = rw
      rw = rh
      rh = tw
    }
    ry -= half
    // A negative `sx` mirrors it: a spin about its upright axis.
    const x0 = sx >= 0 ? x + rx * sx : x + (rx + rw) * sx
    put(x0, y + ry * sy, rw * Math.abs(sx) + 0.06, rh * sy + 0.06, color)
  }
  for (const [fx, fy, fw, fh, ci] of rectsOf(frame)) {
    const color = ink[ci]
    if (!color) continue
    place((fx - 15) * c, (fy - BOX.height) * c, fw * c, fh * c, color)
  }
}

// Draws the buds, their dust and sparks. `back` draws the row behind Clawd.
export function drawBuds(put: Put, w: Buds, g: Geo, look: Look, still: boolean, layer: 'back' | 'front') {
  const t = w.t
  const side = sideOf(g)
  const base = [...INK]
  const dim = base.map(c => (c ? mix(c, '#3b2a24', 0.28) : c))

  for (const b of w.list) {
    if (!out(b)) continue
    const isBack = settled(b) && b.slot >= FRONT
    if ((layer === 'back') !== isBack) continue
    const u = t - b.at
    const age = Math.floor((t + b.seed * 3) * FPS)
    let frame = STILL
    let size = S
    let sx = 1
    let sy = 1
    let quarter = 0
    switch (b.state) {
      case 'emerge': {
        const k = u / EMERGE
        size = S * easeOutBack(k)
        sy = 1 + 0.1 * Math.sin(k * 10) * (1 - k)
        sx = 2 - sy
        // The bridge of body between them thins and snaps.
        const th = 1.5 * (1 - smooth((k - 0.5) / 0.45))
        if (th > 0.08) put(b.x + 0.6, side.y - 1.7 - th / 2, side.x + 1.4 - (b.x + 0.6), th, base[1] ?? '')
        break
      }
      case 'fly': {
        const k = clamp(u / FLY, 0, 1)
        // A spin about its upright axis as it sails over, like a tossed coin,
        // stretched along the arc and square again to land.
        const turn = Math.cos(smooth(k) * Math.PI * 2)
        sx = Math.sign(turn || 1) * Math.max(0.12, Math.abs(turn)) * 0.94
        sy = 1.06
        break
      }
      case 'land': {
        const k = u / LAND
        sy = 1 - 0.3 * Math.exp(-k * 4) * Math.cos(k * 10)
        sx = 2 - sy
        break
      }
      case 'work': {
        const n = Math.floor(u * FPS)
        frame = n < LAPTOP_IN.length ? (LAPTOP_IN[n] ?? 0) : (LAPTOP_LOOP[(n - LAPTOP_IN.length + Math.floor(b.seed * 3)) % 3] ?? 0)
        if (Math.abs(b.toX - b.x) > 0.05) frame = CRAB[age % CRAB.length] ?? 0
        break
      }
      case 'pack':
        frame = LAPTOP_OUT[Math.min(LAPTOP_OUT.length - 1, Math.floor(u * FPS))] ?? 0
        break
      case 'hop': {
        const k = u / HOP
        sy = k < 0.3 ? 1 - 0.22 * Math.sin((k / 0.3) * Math.PI) : 1.08
        sx = 2 - sy
        break
      }
      case 'run':
        frame = CRAB[age % CRAB.length] ?? 0
        break
      case 'leap': {
        const k = clamp(u / LEAP, 0, 1)
        size = S * (1 - 0.85 * smooth((k - 0.45) / 0.55))
        sy = 1.1
        sx = 0.92
        break
      }
    }
    if (still) {
      frame = STILL
      size = S
      sx = sy = 1
      quarter = 0
    }
    drawBud(put, frame, b.x, b.y, size, sx, sy, quarter, isBack ? dim : base)
    // A working bud's laptop glows now and then in the form's colour.
    if (!still && b.state === 'work' && look.lit > 0 && u > 0.8) {
      const ph = (t * 1.3 + b.seed * 5) % 2.2
      if (ph < 0.5) {
        const a = Math.sin((ph / 0.5) * Math.PI)
        put(b.x + 1.6, b.y - 3.6 - ph * 2.4, 0.5, 0.5, alpha(look.tone, 0.85 * a))
      }
    }
  }
  if (layer === 'back' || still) return

  for (const r of w.rings) {
    // A ring of light pieces running outward and fading.
    const k = r.age / r.life
    const rad = r.reach * easeOutCubic(k)
    const a = (1 - k) * 0.9
    const n = 14
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2
      const px = r.x + Math.cos(ang) * rad
      const py = r.y + Math.sin(ang) * rad * 0.55
      if (py > g.ground) continue
      const s = 0.55 * (1 - k * 0.5)
      put(px - s / 2, py - s / 2, s, s, alpha(i % 2 ? look.tone : '#ffffff', a))
    }
  }
  drawEffects(put, w.fx)
  for (const p of w.puffs) {
    const k = p.age / p.life
    const s = p.spark ? p.size * (1 - k * 0.6) : p.size * (1 + k * 1.4)
    put(p.x - s / 2, p.y - s / 2, s, s, alpha(p.color, p.spark ? 1 - k : (1 - k) * 0.55))
  }
}
