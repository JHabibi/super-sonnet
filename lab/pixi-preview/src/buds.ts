// Subagents as little Clawds. Each one buds out of the big Clawd's left side,
// gets spat out to the left, lands in a row and types on its own laptop. When
// its subagent finishes it packs up, runs back, leaps into his side and is
// absorbed.
//
// Drawn into the enhanced scene's world (same units: one big-Clawd pixel), in
// front of the big Clawd, so it shares his bloom and coordinates.
import { Container, Graphics } from 'pixi.js'
import { GlowFilter } from 'pixi-filters'
import { BOX, FRAMES } from '../../../hooks/clawd-frames'
import { FORMS } from './enhanced'

const CELL = 0.5
const S = 0.42 // a bud's size against the big Clawd
const INK = ['', '#d97757', '#be694d', '#141413', '#8b8b8b', '#d97757']
const STILL = 0
const LAPTOP_IN = [3, 4, 4, 5, 6, 7, 8, 9]
const LAPTOP_LOOP = [10, 11, 12]
const LAPTOP_OUT = [13, 14, 15, 16, 17, 17, 18, 19]
const CRAB = [37, 38, 39, 40, 41, 42, 43, 44]
const FPS = 12

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const smooth = (u: number) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u) }
const easeOutBack = (u: number) => { u = clamp(u, 0, 1); const c = 1.9; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2) }
const hex = (s: string) => parseInt(s.slice(1), 16)
function hash(a: number, b = 0): number {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

type Rect = readonly [number, number, number, number, number]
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

// One Clawd, feet centred on (0, 0), in his own pixels.
function paint(g: Graphics, frame: number) {
  const top = -BOX.height * CELL
  for (const [x, y, w, h, c] of rectsOf(frame)) {
    const col = INK[c]
    if (!col) continue
    g.rect(-15 * CELL + x * CELL, top + y * CELL, w * CELL + 0.03, h * CELL + 0.03).fill({ color: hex(col) })
  }
}

type State = 'emerge' | 'fly' | 'land' | 'work' | 'pack' | 'hop' | 'run' | 'leap' | 'gone'
type Bud = {
  id: string
  born: number
  state: State
  at: number // when the state began
  x: number
  y: number
  fromX: number
  fromY: number
  toX: number
  toY: number
  done: boolean
  seed: number
  g: Graphics
  row: number
}
type Puff = { x: number; y: number; vx: number; vy: number; age: number; life: number; r: number; color: number; add: boolean }

export type Pose = { dx: number; sx: number; sy: number }

export function makeBuds(world: Container, at: number, cx: number, ground: number) {
  const layer = new Container()
  const back = new Container()
  const front = new Container()
  const fx = new Graphics()
  const glowFx = new Graphics()
  glowFx.blendMode = 'add'
  const neck = new Graphics()
  layer.addChild(back, neck, front, fx, glowFx)
  const glow = new GlowFilter({ distance: 6, outerStrength: 0, innerStrength: 0, color: 0xffcb3d, quality: 0.25 })
  back.filters = [glow]
  front.filters = [glow]
  world.addChildAt(layer, at)

  const buds: Bud[] = []
  const puffs: Puff[] = []
  const queue: { kind: 'spawn' | 'finish'; id: string }[] = []
  let nextSpawnAt = 0
  let nextLeapAt = 0
  let lastT = 0
  let rnd = 1
  const rand = () => hash(rnd++, 313)
  const pose: Pose = { dx: 0, sx: 1, sy: 1 }
  const kicks: { at: number; kind: 'spit' | 'gulp' }[] = []

  // Where the bud comes out: his left arm, at its middle.
  const SIDE_X = cx - 6
  const SIDE_Y = ground - 4.6
  const SLOT_X0 = cx - 24.5
  const SLOT_DX = 5.2
  const FRONT = 5
  const slotOf = (i: number) => i < FRONT
    ? { x: SLOT_X0 - i * SLOT_DX, y: ground, row: 0 }
    : { x: SLOT_X0 - SLOT_DX / 2 - (i - FRONT) * SLOT_DX, y: ground - 1.5, row: 1 }

  function set(b: Bud, s: State, t: number) { b.state = s; b.at = t }
  const staying = () => buds.filter(b => b.state !== 'gone' && !['hop', 'run', 'leap'].includes(b.state))

  function spawn(id: string) { queue.push({ kind: 'spawn', id }) }
  function finish(id: string) { const b = buds.find(x => x.id === id); if (b) b.done = true }

  function begin(id: string, t: number) {
    const slot = slotOf(staying().length)
    const g = new Graphics()
    const b: Bud = { id, born: t, state: 'emerge', at: t, x: SIDE_X, y: SIDE_Y, fromX: SIDE_X, fromY: SIDE_Y, toX: slot.x, toY: slot.y, done: false, seed: rand(), g, row: slot.row }
    buds.push(b)
    ;(slot.row ? back : front).addChild(g)
  }

  function dust(x: number, y: number, n: number, color = 0x8a7f72) {
    for (let i = 0; i < n; i++) {
      const s = rand() < 0.5 ? -1 : 1
      puffs.push({ x: x + s * rand() * 1.2, y: y - 0.2, vx: s * (2 + rand() * 4), vy: -(0.5 + rand() * 1.5), age: 0, life: 0.45 + rand() * 0.3, r: 0.35 + rand() * 0.4, color, add: false })
    }
  }
  function sparks(x: number, y: number, n: number, color: string, speed = 9) {
    for (let i = 0; i < n; i++) {
      const a = rand() * Math.PI * 2
      const v = speed * (0.4 + rand() * 0.8)
      puffs.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.8 - 2, age: 0, life: 0.35 + rand() * 0.45, r: 0.18 + rand() * 0.25, color: hex(color), add: true })
    }
  }

  function step(t: number, level: keyof typeof FORMS) {
    const dt = clamp(t - lastT, 0, 0.1)
    lastT = t
    const form = FORMS[level]
    const tone = form.flame?.glow ?? form.flame?.mid ?? (form.halo?.color) ?? '#ffcf8a'
    const lit = form.flame ? 1 : form.halo ? 0.6 : 0

    // Starts are spaced out so a parallel launch reads as a quick volley.
    while (queue.length && t >= nextSpawnAt) {
      const q = queue.shift()!
      begin(q.id, t)
      nextSpawnAt = t + 0.38
    }

    for (const b of buds) {
      const u = t - b.at
      switch (b.state) {
        case 'emerge': {
          // Grows out of his side, pushing a little further left as it swells.
          const k = u / 0.5
          b.x = SIDE_X - 1.6 * smooth(k)
          b.y = SIDE_Y + ((BOX.height * CELL * S) / 2) * smooth(k)
          if (k >= 1) {
            set(b, 'fly', t)
            b.fromX = b.x
            b.fromY = b.y
            kicks.push({ at: t, kind: 'spit' })
            sparks(b.x + 1, b.y - 2, 10, tone === '#ffcf8a' ? '#ffd9b0' : tone, 6)
          }
          break
        }
        case 'fly': {
          const D = 0.62
          const k = clamp(u / D, 0, 1)
          b.x = b.fromX + (b.toX - b.fromX) * k
          const arc = 5 + Math.abs(b.toX - b.fromX) * 0.12
          b.y = b.fromY + (b.toY - b.fromY) * k - arc * 4 * k * (1 - k)
          if (k >= 1) { set(b, 'land', t); b.x = b.toX; b.y = b.toY; dust(b.x, b.y, 7) }
          break
        }
        case 'land':
          if (u > 0.28) set(b, 'work', t)
          break
        case 'work':
          if (b.done && u > 0.6) set(b, 'pack', t)
          break
        case 'pack':
          if (u >= LAPTOP_OUT.length / FPS) set(b, 'hop', t)
          break
        case 'hop':
          b.y = b.toY - 1.6 * Math.sin(Math.PI * clamp(u / 0.3, 0, 1))
          if (u >= 0.34) { set(b, 'run', t); b.fromX = b.x; b.y = b.toY }
          break
        case 'run': {
          // Runs back along the ground, then leaps when it is close and it is its turn.
          const stop = SIDE_X - 6.5
          b.x = Math.min(stop, b.x + 17 * dt)
          b.y = b.toY - Math.abs(Math.sin(u * 14)) * 0.35
          if (b.x >= stop && t >= nextLeapAt) {
            set(b, 'leap', t)
            b.fromX = b.x
            b.fromY = b.toY
            nextLeapAt = t + 0.22
          }
          break
        }
        case 'leap': {
          const D = 0.42
          const k = clamp(u / D, 0, 1)
          const tx = SIDE_X + 2.2
          const ty = SIDE_Y + 1.2
          b.x = b.fromX + (tx - b.fromX) * k
          b.y = b.fromY + (ty - b.fromY) * k - 4.5 * 4 * k * (1 - k)
          if (k >= 1) {
            set(b, 'gone', t)
            kicks.push({ at: t, kind: 'gulp' })
            sparks(SIDE_X + 0.5, SIDE_Y, 18, tone === '#ffcf8a' ? '#ffe2c4' : tone, 10)
            sparks(SIDE_X + 0.5, SIDE_Y, 8, '#ffffff', 6)
          }
          break
        }
      }
    }

    // Those that stay slide along to close gaps.
    const keep = staying()
    keep.forEach((b, i) => {
      const slot = slotOf(i)
      b.toY = slot.y
      if (slot.row !== b.row) {
        b.row = slot.row
        ;(slot.row ? back : front).addChild(b.g)
      }
      b.toX = slot.x
      if (b.state === 'work' || b.state === 'land' || b.state === 'pack') {
        const d = b.toX - b.x
        b.x += Math.sign(d) * Math.min(Math.abs(d), 9 * dt)
        b.y += (b.toY - b.y) * Math.min(1, dt * 10)
      }
    })

    // Draw.
    neck.clear()
    for (const b of buds) {
      const g = b.g
      g.clear()
      if (b.state === 'gone') { g.visible = false; continue }
      g.visible = true
      const u = t - b.at
      const age = Math.floor((t + b.seed * 3) * FPS)
      let frame = STILL
      let size = S
      let sx = 1
      let sy = 1
      let rot = 0
      let flip = 1
      switch (b.state) {
        case 'emerge': {
          const k = u / 0.5
          size = S * easeOutBack(k * 1.05)
          sy = 1 + 0.08 * Math.sin(k * 9)
          // The bridge of body between them thins and snaps.
          const th = 2.4 * (1 - smooth((k - 0.55) / 0.45))
          if (th > 0.05) {
            const y = SIDE_Y + 0.3
            neck.roundRect(b.x, y - th / 2, SIDE_X + 1.6 - b.x, th, th / 2).fill({ color: 0xd97757 })
          }
          break
        }
        case 'fly': {
          const k = clamp(u / 0.62, 0, 1)
          rot = -Math.PI * 2 * smooth(k)
          sy = 1.05
          sx = 0.95
          break
        }
        case 'land': {
          const k = u / 0.28
          sy = 1 - 0.28 * Math.exp(-k * 4) * Math.cos(k * 9)
          sx = 2 - sy
          break
        }
        case 'work': {
          const n = Math.floor(u * FPS)
          frame = n < LAPTOP_IN.length ? LAPTOP_IN[n]! : LAPTOP_LOOP[(n - LAPTOP_IN.length + Math.floor(b.seed * 3)) % 3]!
          if (Math.abs(b.toX - b.x) > 0.05) frame = CRAB[age % CRAB.length]!
          break
        }
        case 'pack':
          frame = LAPTOP_OUT[Math.min(LAPTOP_OUT.length - 1, Math.floor(u * FPS))]!
          break
        case 'hop': {
          const k = u / 0.34
          sy = k < 0.25 ? 1 - 0.2 * Math.sin((k / 0.25) * Math.PI) : 1.08
          sx = 2 - sy
          break
        }
        case 'run':
          frame = CRAB[age % CRAB.length]!
          break
        case 'leap': {
          const k = clamp(u / 0.42, 0, 1)
          size = S * (1 - smooth((k - 0.55) / 0.45))
          rot = 0.5 * k
          sy = 1.1
          sx = 0.92
          break
        }
      }
      paint(g, frame)
      g.position.set(b.x, b.y)
      g.pivot.set(0, rot ? -(BOX.height * CELL) / 2 : 0)
      if (rot) g.position.set(b.x, b.y - (BOX.height * CELL * size) / 2)
      g.rotation = rot
      g.scale.set(size * sx * flip, size * sy)
      g.tint = b.row ? 0xd8d2cc : 0xffffff
    }

    // The big Clawd recoils as he spits one out, and gulps as one comes home.
    pose.dx = 0
    pose.sx = 1
    pose.sy = 1
    for (const b of buds) if (b.state === 'emerge') {
      const k = (t - b.at) / 0.5
      pose.dx += 0.35 * smooth(k)
      pose.sx *= 1 + 0.05 * smooth(k)
      pose.sy *= 1 - 0.04 * smooth(k)
    }
    for (let i = kicks.length - 1; i >= 0; i--) {
      const kk = kicks[i]!
      const s = t - kk.at
      if (s > 1) { kicks.splice(i, 1); continue }
      const w = Math.exp(-s * 7) * Math.cos(s * 24)
      if (kk.kind === 'spit') {
        pose.dx += 0.6 * Math.exp(-s * 6)
        pose.sy *= 1 + 0.1 * w
        pose.sx *= 1 - 0.07 * w
      } else {
        pose.sy *= 1 - 0.14 * w
        pose.sx *= 1 + 0.1 * w
        pose.dx += 0.4 * Math.exp(-s * 8)
      }
    }

    // Dust and sparks.
    fx.clear()
    glowFx.clear()
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i]!
      p.age += dt
      if (p.age >= p.life) { puffs.splice(i, 1); continue }
      p.vx *= Math.exp(-3 * dt)
      p.vy += (p.add ? 6 : -1) * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      const k = p.age / p.life
      const a = (1 - k) * (p.add ? 1 : 0.45)
      ;(p.add ? glowFx : fx).circle(p.x, p.y, p.r * (p.add ? 1 - k * 0.5 : 1 + k * 1.5)).fill({ color: p.color, alpha: a })
    }

    glow.color = hex(tone)
    glow.outerStrength = lit * (1.1 + 0.2 * Math.sin(t * 9))
  }

  const running = () => buds.filter(b => b.state !== 'gone' && !b.done).length + queue.filter(q => q.kind === 'spawn').length
  return { spawn, finish, step, pose, running }
}
