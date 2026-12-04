// The same Clawd, forms and timings as hooks/sprite.ts, drawn with Pixi.js:
// a shader flame, bloom, real particles, glowing lightning, and a shockwave
// when he powers up.
import { Application, BlurFilter, Container, Geometry, Graphics, Mesh, Shader, Sprite, Text, Texture, Rectangle } from 'pixi.js'
import { AdvancedBloomFilter, GlowFilter, ShockwaveFilter } from 'pixi-filters'
import { ANIMS, BOX, FRAMES } from '../../../hooks/clawd-frames'
import { headOf } from '../../../hooks/sprite'

type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max' | 'ultra'

// ---- helpers, as in sprite.ts -------------------------------------------------
function hash(a: number, b = 0): number {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}
const fract = (v: number) => v - Math.floor(v)
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const smooth = (u: number) => u * u * (3 - 2 * u)
const hex = (s: string) => parseInt(s.slice(1), 16)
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
const rgb = (s: string) => [parseInt(s.slice(1, 3), 16) / 255, parseInt(s.slice(3, 5), 16) / 255, parseInt(s.slice(5, 7), 16) / 255]

// ---- forms (identical values to sprite.ts) -------------------------------------
type Flame = { outer: string; mid: string; core: string; glow: string; height: number; reach: number; speed: number; sharp?: number }
type Form = {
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
  tint?: string // washes Clawd's body toward this colour
  beam?: string // a column of light rising out of the aura
  quake?: string // dust and rock chips kicked up from the ground
  pulse?: number // seconds between surges
}
const GOLD = { main: '#ffcf1f', shade: '#d98f00', light: '#fff6b8' }
export const FORMS: Record<Level, Form> = {
  low: { eye: '#1b1b1a', twinkles: 0, twinkle: '', sparks: 0, spark: '', bolts: 0, bolt: '', shake: 0 },
  medium: { halo: { color: '#ffd84d', strength: 0.085 }, eye: '#1b1b1a', rim: '#ffe9a3', twinkles: 7, twinkle: '#fff3b0', sparks: 5, spark: '#ffe98a', bolts: 0, bolt: '', shake: 0 },
  high: { flame: { outer: '#ff9a00', mid: '#ffc81a', core: '#fff3ad', glow: '#ffcb3d', height: 21, reach: 10, speed: 1 }, hair: { ...GOLD, scale: 1 }, eye: '#0b4f4a', rim: '#fff2a6', twinkles: 0, twinkle: '', sparks: 12, spark: '#fff6c2', bolts: 0, bolt: '', shake: 0 },
  xhigh: { flame: { outer: '#ff9200', mid: '#ffc81a', core: '#fff7c4', glow: '#ffcb3d', height: 24, reach: 10.5, speed: 1.25 }, hair: { ...GOLD, scale: 1.22 }, eye: '#0b4f4a', rim: '#fff6c0', twinkles: 0, twinkle: '', sparks: 16, spark: '#fff6c2', bolts: 3, bolt: '#58b8ff', shake: 0.1 },
  max: { flame: { outer: '#1a55e8', mid: '#25b4ff', core: '#d9f7ff', glow: '#3d9dff', height: 28, reach: 11, speed: 1.6 }, hair: { main: '#31bcff', shade: '#0b6fd8', light: '#c9f3ff', scale: 1.15 }, eye: '#0a3f73', rim: '#bff1ff', twinkles: 5, twinkle: '#e8fbff', sparks: 24, spark: '#d6f6ff', bolts: 3, bolt: '#7fe0ff', shake: 0.18 },
  // Kioken, for ultracode: the base form pushed past its limit. Dark hair, a
  // crimson aura with sharp pink-white wisps that surges in beats, his body
  // flushed red, a pink beam into the sky, and the ground cracking around him.
  ultra: {
    flame: { outer: '#c8102e', mid: '#ff3b66', core: '#ffc9da', glow: '#ff2448', height: 30, reach: 11, speed: 1.9, sharp: 1 },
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
const RANK: Record<Level, number> = { low: 0, medium: 1, high: 2, xhigh: 3, max: 4, ultra: 5 }

// ---- Clawd's frames --------------------------------------------------------------
const CLAWD_INK = ['', '#d97757', '#be694d', '#141413', '#8b8b8b', '#d97757']
const STILL = ANIMS.Laptop[0] ?? 0
const PLAYLIST: number[] = []
for (const name of ['Laptop', 'Stretching', 'CrabWalking', 'Snooze'] as const) {
  for (let i = 0; i < 90; i++) PLAYLIST.push(STILL)
  PLAYLIST.push(...ANIMS[name])
}
const frameAt = (n: number) => PLAYLIST[n % PLAYLIST.length] ?? STILL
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
type Spike = readonly [number, number, number, number, number]
const SPIKES: readonly Spike[] = [
  [0.22, 3.6, 5.4, -1.2, 0], [0.78, 3.6, 5.4, 1.2, 0], [0.08, 3.0, 3.8, -1.5, 1], [0.5, 3.8, 6.6, 0.25, 1],
  [0.92, 3.0, 3.8, 1.5, 1], [0.3, 2.6, 2.4, -0.8, 2], [0.68, 2.8, 3.1, 0.6, 2],
]
type Hair = { main: string; shade: string; light: string; scale: number }
const CELL = 0.5

// Clawd and his hair: the same pixels as the mod, onto a Graphics.
function drawClawd(g: Graphics, frame: number, eye: string, rim: string | undefined, hair: Hair | undefined, left: number, ground: number, t: number, tint?: string, tintK = 0) {
  const put = (x: number, y: number, w: number, h: number, c: string) => { if (c) g.rect(x, y, w, h).fill(hex(c)) }
  const top = ground - BOX.height * CELL
  const ink = [...CLAWD_INK]
  ink[3] = eye
  if (rim) ink[5] = mix('#d97757', rim, 0.6)
  if (tint && tintK > 0) for (const i of [1, 2, 5]) ink[i] = mix(ink[i]!, i === 2 ? mix(tint, '#5a0a10', 0.45) : tint, tintK)
  for (const [x, y, w, h, c] of rectsOf(frame)) put(left + x * CELL, top + y * CELL, w * CELL + 0.02, h * CELL + 0.02, ink[c] ?? '')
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
  for (let gx = Math.round(3 / G); gx < Math.round((3 + width) / G); gx++) for (let gy = GH - 2; gy < GH; gy++) grid[gy * GW + gx] = 2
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
  for (let gy = 0; gy < GH; gy++) {
    let gx = 0
    while (gx < GW) {
      const v = grid[gy * GW + gx] ?? 0
      let e = gx + 1
      while (e < GW && grid[gy * GW + e] === v) e++
      if (v) put(gx0 + gx * G, gy0 + gy * G, (e - gx) * G + 0.01, G + 0.01, palette[v] ?? '')
      gx = e
    }
  }
}

// ---- textures ---------------------------------------------------------------------
function canvasTex(w: number, h: number, paint: (c: CanvasRenderingContext2D) => void): Texture {
  const cv = document.createElement('canvas')
  cv.width = w
  cv.height = h
  paint(cv.getContext('2d')!)
  return Texture.from(cv)
}
const softDot = () => canvasTex(64, 64, c => {
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,255,255,0.75)')
  g.addColorStop(0.6, 'rgba(255,255,255,0.18)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 64, 64)
})
const bigGlow = () => canvasTex(256, 256, c => {
  const g = c.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, `rgba(255,255,255,${Math.pow(1 - i / 10, 2.2).toFixed(3)})`)
  c.fillStyle = g
  c.fillRect(0, 0, 256, 256)
})
const starTex = () => canvasTex(128, 128, c => {
  c.translate(64, 64)
  for (const [len, wid] of [[62, 3.2], [30, 2]] as const) {
    for (let r = 0; r < (len > 40 ? 2 : 2); r++) {
      c.save()
      c.rotate((r * Math.PI) / 2 + (len > 40 ? 0 : Math.PI / 4))
      const g = c.createLinearGradient(-len, 0, len, 0)
      g.addColorStop(0, 'rgba(255,255,255,0)')
      g.addColorStop(0.5, 'rgba(255,255,255,1)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      c.fillStyle = g
      c.beginPath()
      c.moveTo(-len, 0)
      c.quadraticCurveTo(0, -wid, len, 0)
      c.quadraticCurveTo(0, wid, -len, 0)
      c.fill()
      c.restore()
    }
  }
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 14)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  c.fillStyle = g
  c.fillRect(-14, -14, 28, 28)
})
const beamTex = () => canvasTex(64, 512, c => {
  // Bright in the middle, soft at the sides, fading out toward the top.
  const img = c.createImageData(64, 512)
  for (let y = 0; y < 512; y++) {
    const v = Math.pow(y / 511, 0.7)
    for (let x = 0; x < 64; x++) {
      const d = Math.abs(x - 31.5) / 32
      const a = Math.pow(Math.max(0, 1 - d), 2.4) * v
      const i = (y * 64 + x) * 4
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255
      img.data[i + 3] = Math.round(a * 255)
    }
  }
  c.putImageData(img, 0, 0)
})
const raysTex = () => canvasTex(512, 512, c => {
  c.translate(256, 256)
  for (let i = 0; i < 18; i++) {
    c.save()
    c.rotate((i / 18) * Math.PI * 2 + hash(i, 3) * 0.2)
    const w = 0.05 + hash(i, 4) * 0.08
    const g = c.createLinearGradient(0, 0, 256, 0)
    g.addColorStop(0, 'rgba(255,255,255,0.0)')
    g.addColorStop(0.15, `rgba(255,255,255,${0.5 + hash(i, 5) * 0.5})`)
    g.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = g
    c.beginPath()
    c.moveTo(0, 0)
    c.lineTo(256, -256 * w)
    c.lineTo(256, 256 * w)
    c.fill()
    c.restore()
  }
})

// ---- the aura shader ---------------------------------------------------------------
const VERT = `in vec2 aPosition;
out vec2 vPos;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
  mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
  gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
  vPos = aPosition;
}`
const FRAG = `precision highp float;
in vec2 vPos;
out vec4 finalColor;
uniform float uTime;
uniform float uK;
uniform float uUp;
uniform float uRu;
uniform float uRs;
uniform float uRd;
uniform float uCx;
uniform float uCy;
uniform float uGround;
uniform float uSpeed;
uniform float uFlash;
uniform float uSharp;
uniform vec3 uOuter;
uniform vec3 uMid;
uniform vec3 uCore;
uniform vec3 uGlow;
uniform vec3 uSp[9];

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * vnoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
float radiusAt(float a) {
  float ca = cos(a), sa = sin(a);
  float rv = ca >= 0.0 ? uRu : uRd;
  float r = 1.0 / sqrt((ca * ca) / (rv * rv) + (sa * sa) / (uRs * uRs));
  float extra = 0.0;
  for (int i = 0; i < 9; i++) {
    float d = abs(a - uSp[i].x) / uSp[i].y;
    if (d < 1.0) extra = max(extra, uSp[i].z * pow(1.0 - d, 1.3));
  }
  return r + extra;
}
void main() {
  vec2 p = vPos;
  float t = uTime * uSpeed;
  // Heat shimmer: the whole field wobbles upward.
  vec2 q = p + vec2(fbm(vec2(p.x * 0.35, p.y * 0.25 + t * 1.6)) - 0.5, 0.0) * 1.6;
  float dx = q.x - uCx;
  float dy = q.y - uCy;
  float wx = dx * (1.0 + 0.05 * max(0.0, -dy));
  float a = atan(wx, -dy);
  float dist = length(vec2(wx, dy));
  // Tongues of flame that run up the edge.
  float tongue = fbm(vec2(a * 2.6, dist * 0.22 - t * 2.4));
  // Kioken: thin, tall, pointed wisps that shoot straight up.
  float wisp = fbm(vec2(a * 7.5, dist * 0.09 - t * 3.6));
  wisp = pow(smoothstep(0.35, 0.8, wisp), 2.0) * 1.6 * smoothstep(1.3, 0.0, abs(a));
  tongue = mix(tongue, 0.35 + wisp, uSharp);
  float r = radiusAt(a) * (0.9 + 0.4 * tongue);
  float ratio = dist / r;
  // Bright streaks rising through the body.
  float streak = fbm(vec2(q.x * 0.9, q.y * 0.12 + t * 3.2));
  float lick = smoothstep(0.35, 0.85, streak);

  float aOuter = 1.0 - smoothstep(0.86, 1.02, ratio);
  float aMid = 1.0 - smoothstep(0.6, 0.8, ratio - lick * 0.08);
  float aCore = 1.0 - smoothstep(0.3, 0.55, ratio - lick * 0.12);
  vec3 col = uOuter;
  col = mix(col, uMid, aMid);
  col = mix(col, uCore, aCore);
  col += vec3(lick * 0.22) * aMid;
  float body = aOuter * (0.74 + 0.26 * aMid);
  // Soft outer glow beyond the flame.
  float glow = exp(-max(ratio - 0.9, 0.0) * 4.0) * 0.22 * (1.0 - aOuter);
  float wide = exp(-pow(length(vec2(dx / (uRs * 1.6), (dy + 2.5) / (uRu * 1.5))), 2.0) * 1.2) * 0.16;
  vec3 c = col * body + uGlow * (glow + wide);
  float alpha = clamp(body + glow + wide, 0.0, 1.0);
  c += uFlash * vec3(0.5) * body;
  float below = smoothstep(uGround - 0.3, uGround + 0.2, p.y);
  float k = uK * (1.0 - below);
  finalColor = vec4(c * k, alpha * k);
}`

class Aura {
  mesh: Mesh<Geometry, Shader>
  u: any
  constructor(W: number, H: number) {
    const geometry = new Geometry({ attributes: { aPosition: [0, 0, W, 0, W, H, 0, H] }, indexBuffer: [0, 1, 2, 0, 2, 3] })
    const shader = Shader.from({
      gl: { vertex: VERT, fragment: FRAG },
      resources: {
        au: {
          uTime: { value: 0, type: 'f32' }, uK: { value: 0, type: 'f32' }, uUp: { value: 1, type: 'f32' },
          uRu: { value: 1, type: 'f32' }, uRs: { value: 1, type: 'f32' }, uRd: { value: 5.6, type: 'f32' },
          uCx: { value: 0, type: 'f32' }, uCy: { value: 0, type: 'f32' }, uGround: { value: 0, type: 'f32' },
          uSpeed: { value: 1, type: 'f32' }, uFlash: { value: 0, type: 'f32' }, uSharp: { value: 0, type: 'f32' },
          uOuter: { value: new Float32Array(3), type: 'vec3<f32>' }, uMid: { value: new Float32Array(3), type: 'vec3<f32>' },
          uCore: { value: new Float32Array(3), type: 'vec3<f32>' }, uGlow: { value: new Float32Array(3), type: 'vec3<f32>' },
          uSp: { value: new Float32Array(27), type: 'vec3<f32>', size: 9 },
        },
      },
    })
    this.mesh = new Mesh({ geometry, shader })
    this.mesh.blendMode = 'add'
    this.u = (shader.resources as any).au.uniforms
  }
  set(fl: Flame, cx: number, ground: number, t: number, n: number, boost: number, k: number, flash: number) {
    const u = this.u
    const up = (fl.height - 4.6) * boost
    const Ru = up * 0.55
    const sp = u.uSp as Float32Array
    for (let i = 0; i < 9; i++) {
      const uu = -1 + (2 * i) / 8
      const a0 = uu * 1.5 + (hash(i, 7) - 0.5) * 0.12
      const saw = fract(t * fl.speed * (0.9 + hash(i, 3) * 1.1) + hash(i, 5))
      const flick = 0.55 + 0.45 * (saw < 0.8 ? saw / 0.8 : 1 - (saw - 0.8) / 0.2)
      const e = (up - Ru) * (0.15 + 0.85 * Math.pow(Math.max(0, Math.cos(a0)), 1.5)) * (0.75 + 0.25 * hash(i, 9)) * flick
      sp[i * 3] = a0 + 0.07 * Math.sin(t * 4 + i * 1.9)
      sp[i * 3 + 1] = 0.17 + 0.08 * hash(i, 11)
      sp[i * 3 + 2] = e
    }
    u.uTime = t
    u.uK = k
    u.uUp = up
    u.uRu = Ru
    u.uRs = fl.reach * 0.66
    u.uCx = cx
    u.uCy = ground - 4.6
    u.uGround = ground
    u.uSpeed = fl.speed
    u.uFlash = flash
    u.uSharp = fl.sharp ?? 0
    ;(u.uOuter as Float32Array).set(rgb(fl.outer))
    ;(u.uMid as Float32Array).set(rgb(fl.mid))
    ;(u.uCore as Float32Array).set(rgb(fl.core))
    ;(u.uGlow as Float32Array).set(rgb(fl.glow))
  }
}

// ---- particles ---------------------------------------------------------------------
type P = { s: Sprite; x: number; y: number; vx: number; vy: number; life: number; age: number; size: number; c0: string; c1: string; seed: number; drag: number; rise: number }
class Particles {
  layer = new Container()
  list: P[] = []
  pool: Sprite[] = []
  constructor(private tex: Texture) { this.layer.blendMode = 'add' }
  spawn(o: Omit<P, 's' | 'age'>) {
    const s = this.pool.pop() ?? new Sprite(this.tex)
    s.anchor.set(0.5)
    this.layer.addChild(s)
    this.list.push({ ...o, s, age: 0 })
  }
  step(dt: number, t: number) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i]!
      p.age += dt
      if (p.age >= p.life) {
        this.layer.removeChild(p.s)
        this.pool.push(p.s)
        this.list.splice(i, 1)
        continue
      }
      // A little curl, so embers wander as they climb.
      p.vx += Math.sin(t * 3 + p.seed * 17 + p.y * 0.4) * 2.2 * dt
      p.vy -= p.rise * dt
      p.vx *= Math.exp(-p.drag * dt)
      p.vy *= Math.exp(-p.drag * 0.5 * dt)
      p.x += p.vx * dt
      p.y += p.vy * dt
      const u = p.age / p.life
      const fade = Math.sin(Math.PI * Math.min(1, u * 1.4 + 0.05)) * (1 - u * 0.3)
      const sp = Math.hypot(p.vx, p.vy)
      p.s.position.set(p.x, p.y)
      p.s.rotation = Math.atan2(p.vy, p.vx) + Math.PI / 2
      const sz = p.size * (1 - u * 0.5)
      p.s.width = sz
      p.s.height = sz * (1 + Math.min(4, sp * 0.12))
      p.s.tint = hex(mix(p.c0, p.c1, u))
      p.s.alpha = clamp(fade, 0, 1)
    }
  }
}

// ---- the scene ---------------------------------------------------------------------
export type Enhanced = {
  app: Application
  render: (t: number, level: Level, label: string, ink: string) => void
  // For lab/pixi-preview/src/buds.ts: the world to draw into, the layer just
  // above Clawd, his feet, and a pose it may nudge him with.
  world: Container
  above: () => number
  cx: number
  ground: number
  pose: { dx: number; sx: number; sy: number }
}

export async function makeEnhanced(cols: number, rows: number, center: number, px: number, bg: string): Promise<Enhanced> {
  const app = new Application()
  await app.init({ width: cols * px, height: rows * px * 2, background: bg, antialias: true, autoStart: false, preference: 'webgl', preserveDrawingBuffer: true })
  const u = 0.6 * px // one Clawd pixel on screen
  const W = cols / 0.6
  const H = rows / 0.3
  const cx = center / 0.6
  const ground = H

  const root = new Container()
  const world = new Container()
  world.scale.set(u)
  root.addChild(world)
  app.stage.addChild(root)

  const dot = softDot()
  const glowT = bigGlow()
  const halo = new Sprite(glowT)
  halo.anchor.set(0.5)
  halo.blendMode = 'add'
  const rays = new Sprite(raysTex())
  rays.anchor.set(0.5)
  rays.blendMode = 'add'
  const pool = new Sprite(glowT)
  pool.anchor.set(0.5)
  pool.blendMode = 'add'
  const aura = new Aura(W, H)
  const back = new Particles(dot)
  const clawd = new Graphics()
  const clawdBox = new Container()
  clawdBox.addChild(clawd)
  const glow = new GlowFilter({ distance: 10, outerStrength: 0, innerStrength: 0, color: 0xffcb3d, quality: 0.25 })
  clawdBox.filters = [glow]
  const front = new Particles(dot)
  const stars = new Container()
  stars.blendMode = 'add'
  const starT = starTex()
  const starSprites: Sprite[] = []
  for (let i = 0; i < 8; i++) {
    const s = new Sprite(starT)
    s.anchor.set(0.5)
    stars.addChild(s)
    starSprites.push(s)
  }
  const boltGlow = new Graphics()
  boltGlow.blendMode = 'add'
  const boltCore = new Graphics()
  boltCore.blendMode = 'add'
  const flashG = new Sprite(glowT)
  flashG.anchor.set(0.5)
  flashG.blendMode = 'add'
  flashG.alpha = 0
  const fxBack = new Container()
  // Kioken extras: a red ambience, a beam of light, a lit crater, and rock chips.
  const ambience = new Sprite(glowT)
  ambience.anchor.set(0.5)
  ambience.blendMode = 'add'
  const beam = new Sprite(beamTex())
  beam.anchor.set(0.5, 1)
  beam.blendMode = 'add'
  const crater = new Sprite(glowT)
  crater.anchor.set(0.5)
  crater.blendMode = 'add'
  const chips = new Graphics()
  type Chip = { x: number; y: number; vx: number; vy: number; r: number; vr: number; s: number; age: number; life: number }
  let chipList: Chip[] = []
  fxBack.addChild(ambience, halo, rays, pool, crater, beam, aura.mesh, back.layer)
  const fxFront = new Container()
  fxFront.addChild(front.layer, stars, boltGlow, boltCore)
  world.addChild(fxBack, chips, clawdBox, fxFront, flashG)

  const labelText = new Text({ text: '', style: { fontFamily: 'DejaVu Sans Mono, monospace', fontWeight: 'bold', fontSize: px * 2 * 0.8, fill: 0xffffff } })
  const labelGlow = new Text({ text: '', style: { fontFamily: 'DejaVu Sans Mono, monospace', fontWeight: 'bold', fontSize: px * 2 * 0.8, fill: 0xffffff } })
  labelGlow.blendMode = 'add'
  root.addChild(labelGlow, labelText)

  const bloom = new AdvancedBloomFilter({ threshold: 0.55, bloomScale: 0.9, brightness: 1.0, blur: 5, quality: 5 })
  const shock = new ShockwaveFilter({ center: { x: cx * u, y: (ground - 6) * u }, speed: 700, amplitude: 12, wavelength: 80, brightness: 1.25, radius: -1, time: 99 })
  fxBack.filters = [bloom]
  fxFront.filters = [new AdvancedBloomFilter({ threshold: 0.3, bloomScale: 1.3, brightness: 1.0, blur: 4, quality: 4 })]
  root.filters = []
  labelGlow.filters = [new BlurFilter({ strength: px * 0.5, quality: 4 })]

  const pose = { dx: 0, sx: 1, sy: 1 }
  let from: Level = 'low'
  let level: Level = 'low'
  let changedAt = -100
  let lastT = 0
  let emitBack = 0
  let emitFront = 0
  const FADE_S = 9 * 0.08
  let rnd = 1
  let prevPh = 1
  const rand = () => hash(rnd++, 77)

  function burst(form: Form, x: number, y: number) {
    const color = form.spark || form.twinkle || '#ffffff'
    const core = form.flame?.core ?? '#ffffff'
    for (let i = 0; i < 46; i++) {
      const a = rand() * Math.PI * 2
      const v = 9 + rand() * 20
      front.spawn({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7 - 4, life: 0.6 + rand() * 0.7, size: 0.35 + rand() * 0.45, c0: core, c1: color, seed: rand(), drag: 2.6, rise: 6 })
    }
  }

  function render(t: number, lv: Level, label: string, ink: string) {
    const dt = Math.max(0, Math.min(0.1, t - lastT))
    lastT = t
    if (lv !== level) {
      from = level
      level = lv
      changedAt = t
      if (RANK[lv] > RANK[from]) {
        burst(FORMS[lv], cx, ground - 6)
        world.filters = [shock]
        shock.time = 0
      }
    }
    const n = Math.floor(t / 0.08)
    const since = t - changedAt
    const k = since >= FADE_S ? 1 : smooth(clamp(since / FADE_S, 0, 1))
    const now = FORMS[level]
    const was = FORMS[from]
    const up = RANK[level] > RANK[from]
    const flash = up ? Math.max(0, 1 - since / 0.35) * (0.35 + 0.12 * RANK[level]) : 0

    // Shockwave on power-up.
    if (world.filters && world.filters.length > 0) {
      shock.time = since
      if (since > 1.4) world.filters = []
    }
    flashG.alpha = flash * 0.9
    flashG.position.set(cx, ground - 6)
    flashG.width = flashG.height = 22 + since * 40
    flashG.tint = hex(now.tint ? now.flame!.glow : now.flame?.core || now.twinkle || '#ffffff')

    // Kioken surges: the aura flares on a beat, then settles.
    const kU = (now.pulse ? k : 0) + (was.pulse && k < 1 ? 1 - k : 0)
    const pulseForm = now.pulse ? now : was.pulse ? was : undefined
    let surge = 0
    if (pulseForm && kU > 0.001) {
      const per = pulseForm.pulse!
      const ph = fract(t / per)
      surge = Math.exp(-ph * 5) * kU
      if (ph < prevPh && kU > 0.5) {
        // Each surge kicks dust out along the ground and chips of rock upward.
        for (let i = 0; i < 18; i++) {
          const side = rand() < 0.5 ? -1 : 1
          back.spawn({ x: cx + side * (2 + rand() * 4), y: ground - 0.3 - rand() * 0.8, vx: side * (10 + rand() * 16), vy: -(1 + rand() * 3), life: 0.7 + rand() * 0.6, size: 0.7 + rand() * 0.9, c0: pulseForm.quake!, c1: '#5a0a10', seed: rand(), drag: 2.2, rise: -2 })
        }
        for (let i = 0; i < 7; i++) {
          chipList.push({ x: cx + (rand() * 2 - 1) * 9, y: ground - 0.2, vx: (rand() - 0.5) * 8, vy: -(10 + rand() * 14), r: rand() * 6, vr: (rand() - 0.5) * 14, s: 0.35 + rand() * 0.5, age: 0, life: 1.2 })
        }
      }
      prevPh = ph
    }
    ambience.visible = beam.visible = crater.visible = kU > 0.001
    if (pulseForm && kU > 0.001) {
      ambience.tint = hex(pulseForm.flame!.glow)
      ambience.position.set(cx, ground - 10)
      ambience.width = W * 2.4
      ambience.height = H * 2.2
      ambience.alpha = kU * (0.2 + 0.18 * surge)
      beam.tint = hex(pulseForm.beam!)
      beam.position.set(cx, ground - 6)
      beam.width = 6 * (1 + 0.6 * surge) * (0.92 + 0.08 * Math.sin(t * 31))
      beam.height = ground + 4
      beam.alpha = kU * (0.65 + 0.5 * surge)
      crater.tint = hex(pulseForm.quake!)
      crater.position.set(cx, ground)
      crater.width = 36 * (1 + 0.15 * surge)
      crater.height = 5
      crater.alpha = kU * (0.55 + 0.45 * surge)
    }
    chips.clear()
    chipList = chipList.filter(c => (c.age += dt) < c.life)
    for (const c of chipList) {
      c.vy += 38 * dt
      c.x += c.vx * dt
      c.y += c.vy * dt
      c.r += c.vr * dt
      if (c.y > ground) continue
      const a = Math.min(1, (c.life - c.age) * 3)
      const cs = Math.cos(c.r) * c.s
      const sn = Math.sin(c.r) * c.s
      chips.poly([c.x - cs + sn, c.y - sn - cs, c.x + cs + sn, c.y + sn - cs, c.x + cs - sn * 0.6, c.y + sn + cs * 0.6, c.x - cs - sn, c.y - sn + cs]).fill({ color: 0x3a1210, alpha: a })
      chips.poly([c.x - cs + sn, c.y - sn - cs, c.x + cs + sn, c.y + sn - cs, c.x, c.y]).fill({ color: 0xff7a5a, alpha: a * 0.7 })
    }

    // Halo and rays (medium).
    const haloK = (was.halo ? 1 - k : 0) + (now.halo ? k : 0)
    const haloForm = now.halo ?? was.halo
    if (haloForm && haloK > 0.001) {
      const pulse = 1 + 0.07 * Math.sin(t * 2.2)
      halo.visible = true
      halo.tint = hex(haloForm.color)
      halo.position.set(cx, ground - 5.5)
      halo.width = 26 * pulse
      halo.height = 27 * pulse
      halo.alpha = haloK * 0.62
      rays.visible = true
      rays.tint = hex(haloForm.color)
      rays.position.set(cx, ground - 5.5)
      rays.rotation = t * 0.18
      rays.width = rays.height = 30 * pulse
      rays.alpha = haloK * 0.16
    } else {
      halo.visible = rays.visible = false
    }

    // Light pool at his feet.
    const flameA = was.flame && k < 1 ? was.flame : undefined
    const flameB = now.flame
    const poolColor = flameB?.glow ?? flameA?.glow ?? haloForm?.color ?? '#ffffff'
    const poolK = (flameA ? 1 - k : was.halo ? (1 - k) * 0.4 : 0) + (flameB ? k : now.halo ? k * 0.4 : 0)
    pool.visible = poolK > 0.001
    pool.tint = hex(poolColor)
    pool.position.set(cx, ground)
    pool.width = 30
    pool.height = 6
    pool.alpha = poolK * (0.75 + 0.1 * Math.sin(t * 13))

    // Aura: the shader draws the stronger of the two forms while they cross.
    const work = 1
    const aFl = flameB ?? flameA
    if (aFl) {
      const kk = flameB ? (flameA ? 1 : k) : 1 - k
      const blend: Flame = flameA && flameB && k < 1
        ? { outer: mix(flameA.outer, flameB.outer, k), mid: mix(flameA.mid, flameB.mid, k), core: mix(flameA.core, flameB.core, k), glow: mix(flameA.glow, flameB.glow, k), height: flameA.height + (flameB.height - flameA.height) * k, reach: flameA.reach + (flameB.reach - flameA.reach) * k, speed: flameA.speed + (flameB.speed - flameA.speed) * k }
        : aFl
      if (flameA && flameB && k < 1) blend.sharp = (flameA.sharp ?? 0) + ((flameB.sharp ?? 0) - (flameA.sharp ?? 0)) * k
      aura.mesh.visible = true
      aura.set(blend, cx, ground, t * work, n, (0.55 + 0.45 * kk) * (1 + 0.14 * surge), kk, flash + 0.35 * surge)
    } else aura.mesh.visible = false

    // Embers: same counts and spread as the mod's sparks, as moving particles.
    const emit = (form: Form, kf: number) => {
      if (!form.sparks || kf <= 0.01) return
      const fl = form.flame
      const speed = fl?.speed ?? 0.45
      const reach = fl ? fl.reach * 0.7 : 6.5
      const rise = fl ? fl.height * 0.9 : 10
      const rate = (form.sparks / 1.15) * speed * 1.7 * kf
      emitBack += rate * dt * 0.45
      emitFront += rate * dt * 0.55
      const one = (ps: Particles) => {
        const life = (0.7 + rand() * 0.9) / speed
        ps.spawn({ x: cx + (rand() * 2 - 1) * reach, y: ground - 1 - rand() * 3, vx: (rand() - 0.5) * 2, vy: -(rise / life) * (0.4 + rand() * 0.4), life, size: 0.28 + rand() * 0.32, c0: fl?.core ?? '#ffffff', c1: fl ? fl.mid : form.spark, seed: rand(), drag: 0.6, rise: (rise / life) * 0.6 })
      }
      while (emitBack >= 1) { emitBack -= 1; one(back) }
      while (emitFront >= 1) { emitFront -= 1; one(front) }
    }
    if (k < 1) emit(was, 1 - k)
    emit(now, k)
    back.step(dt, t)
    front.step(dt, t)

    // Clawd, with a rim of light that matches the aura.
    const hairA = was.hair
    const hairB = now.hair
    const hair: Hair | undefined = hairA || hairB
      ? { main: mix((hairA ?? hairB)!.main, (hairB ?? hairA)!.main, k), shade: mix((hairA ?? hairB)!.shade, (hairB ?? hairA)!.shade, k), light: mix((hairA ?? hairB)!.light, (hairB ?? hairA)!.light, k), scale: (hairA?.scale ?? 0) * (1 - k) + (hairB?.scale ?? 0) * k }
      : undefined
    const rim = now.rim ?? was.rim
    const shake = was.shake * (1 - k) + now.shake * k
    const dx = shake ? (hash(n, 91) - 0.5) * 2 * shake : 0
    const lift = shake ? hash(n, 92) * shake : 0
    const squash = up ? 1 - 0.12 * Math.exp(-since * 9) * Math.cos(since * 22) : 1
    clawd.clear()
    drawClawd(clawd, frameAt(n), mix(was.eye, now.eye, k), rim, hair, -15 * CELL, 0, t, pulseForm?.tint, kU * (0.48 + 0.34 * surge))
    clawd.position.set(cx + dx + pose.dx, ground - lift)
    clawd.scale.set((2 - squash) * pose.sx, squash * pose.sy)
    const glowColor = flameB?.glow ?? flameA?.glow ?? haloForm?.color ?? '#ffffff'
    const glowK = (was.flame ? 1 - k : was.halo ? (1 - k) * 0.5 : 0) + (now.flame ? k : now.halo ? k * 0.5 : 0)
    glow.color = hex(glowColor)
    glow.outerStrength = glowK * (1.6 + 0.3 * Math.sin(t * 9))
    glow.innerStrength = 0
    clawdBox.visible = true

    // Twinkles (medium, max): same places and timing as the mod.
    let si = 0
    const twinkle = (form: Form, kf: number) => {
      for (let i = 0; i < form.twinkles && si < starSprites.length; i++) {
        const period = 1.5 + hash(i, 21) * 1.6
        const cycle = Math.floor(t / period + hash(i, 22))
        const ph = fract(t / period + hash(i, 22))
        const b = Math.pow(Math.sin(Math.PI * ph), 2)
        const ang = hash(i, cycle + 23) * Math.PI * 2
        const d = 6.2 + hash(i, cycle + 24) * 4.2
        const s = starSprites[si++]!
        s.visible = b > 0.03
        s.position.set(cx + Math.cos(ang) * d, ground - 4.5 - 2.5 + Math.sin(ang) * d * 0.85)
        s.width = s.height = (0.8 + 2.8 * b)
        s.rotation = (t * 0.8 + i) * 0.5
        s.tint = hex(form.twinkle)
        s.alpha = (0.35 + 0.65 * b) * kf
      }
    }
    if (k < 1) twinkle(was, 1 - k)
    twinkle(now, k)
    for (; si < starSprites.length; si++) starSprites[si]!.visible = false

    // Lightning: the mod's paths, as glowing strokes that flicker out.
    boltGlow.clear()
    boltCore.clear()
    const bf = now.bolts && k > 0.5 ? now : undefined
    if (bf) {
      const era = Math.floor(n / 3)
      const life = fract(t / 0.24)
      const flick = life < 0.66 ? 1 - life * 0.6 : 0
      const bx = cx
      const by = ground - 6.5
      for (let b = 0; b < bf.bolts; b++) {
        const seed = era * 31 + b * 977
        if (hash(seed, 1) > 0.6 || flick <= 0) continue
        let kk = 2
        const r = () => hash(seed, kk++)
        const ang = r() * Math.PI * 2
        let x = Math.cos(ang) * (4.5 + r() * 2.5)
        let y = Math.sin(ang) * (3 + r() * 3.5) - 1.5
        let dir = ang + Math.PI / 2 + (r() - 0.5) * 1.2
        const pts: number[] = [bx + x, by + y]
        const branches: number[][] = []
        const segs = 5 + Math.floor(r() * 3)
        for (let s = 0; s < segs; s++) {
          dir += (r() - 0.5) * 1.9
          const len = 1.3 + r() * 1.5
          let nx = x + Math.cos(dir) * len
          let ny = y + Math.sin(dir) * len * 0.9
          if (Math.hypot(nx, ny) > 10) {
            dir += Math.PI * 0.6
            nx = x + Math.cos(dir) * len
            ny = y + Math.sin(dir) * len * 0.9
          }
          // Two extra kinks per segment, so the bolt crackles.
          for (const f of [0.33, 0.66]) {
            const j = (hash(seed + s, f * 100 + n) - 0.5) * 0.7
            pts.push(bx + x + (nx - x) * f - Math.sin(dir) * j, by + y + (ny - y) * f + Math.cos(dir) * j)
          }
          pts.push(bx + nx, by + ny)
          if (s === 2 && r() > 0.5) {
            const bd = dir + (r() > 0.5 ? 1 : -1) * 0.9
            branches.push([bx + nx, by + ny, bx + nx + Math.cos(bd) * 1.6, by + ny + Math.sin(bd) * 1.6])
          }
          x = nx
          y = ny
        }
        const c = hex(bf.bolt)
        for (const [w, a] of [[1.6, 0.18], [0.8, 0.4]] as const) {
          boltGlow.poly(pts, false).stroke({ width: w, color: c, alpha: a * flick, join: 'round', cap: 'round' })
          for (const br of branches) boltGlow.poly(br, false).stroke({ width: w * 0.7, color: c, alpha: a * flick, join: 'round', cap: 'round' })
        }
        boltCore.poly(pts, false).stroke({ width: 0.2, color: 0xffffff, alpha: flick, join: 'round', cap: 'round' })
        for (const br of branches) boltCore.poly(br, false).stroke({ width: 0.14, color: 0xffffff, alpha: flick, join: 'round', cap: 'round' })
      }
    }

    // The effort's name, in the mod's place, with a glow in its own colour.
    const left = Math.max(0, center - 6.2 - label.length)
    for (const tx of [labelText, labelGlow]) {
      tx.text = label
      tx.position.set(left * px, (rows - 1) * px * 2 + px * 0.2)
    }
    labelText.style.fill = hex(ink)
    labelGlow.style.fill = hex(ink)
    labelGlow.alpha = RANK[level] >= 2 ? 0.5 + 0.15 * Math.sin(t * 6) + 0.4 * surge : 0

    app.render()
  }
  return { app, render, world, above: () => world.getChildIndex(clawdBox) + 1, cx, ground, pose }
}
