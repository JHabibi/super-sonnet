// Bakes the desktop scene's pictures into hooks/baked.ts: Clawd's frames in
// each form, each form's aura as a seamless loop, and the pixelfx effects at
// their own resolution, every one a PNG sprite sheet.
//
//   bun lab/bake/bake.ts
//
// The desktop app draws an Svg as a picture and plays its SMIL, so the mod
// ships these sheets and only says, from its hooks, which plays where and when.
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'

import { FRAMES } from '../../hooks/clawd-frames'
import { FORMS, type Level, type Rec, drawBehind, drawClawd, drawInFront } from '../../hooks/sprite'
import { composite, createFrame, createFx, clearFrame } from '../../vendor/pixelfx/src/core/index.js'
import * as poof from '../../vendor/pixelfx/src/fx/spawn/poof.js'
import * as hitSpark from '../../vendor/pixelfx/src/fx/impacts/hit-spark.js'

const OUT = new URL('../../hooks/baked.ts', import.meta.url).pathname
const LEVELS: Level[] = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra']

// ---- a premultiplied RGBA canvas -------------------------------------------
type Canvas = { w: number; h: number; px: Float32Array }
const canvas = (w: number, h: number): Canvas => ({ w, h, px: new Float32Array(w * h * 4) })
function parse(c: string): [number, number, number, number] {
  const v = (i: number) => parseInt(c.slice(i, i + 2), 16)
  return [v(1), v(3), v(5), c.length >= 9 ? v(7) / 255 : 1]
}
// A rectangle in units of `s` canvas pixels, origin at (ox, oy) units.
function painter(cv: Canvas, s: number, ox: number, oy: number) {
  return (x: number, y: number, w: number, h: number, color: string) => {
    if (!color) return
    const [r, g, b, a] = parse(color)
    const x0 = Math.max(0, Math.round((x - ox) * s))
    const y0 = Math.max(0, Math.round((y - oy) * s))
    const x1 = Math.min(cv.w, Math.round((x + w - ox) * s))
    const y1 = Math.min(cv.h, Math.round((y + h - oy) * s))
    for (let yy = y0; yy < y1; yy++)
      for (let xx = x0; xx < x1; xx++) {
        const i = (yy * cv.w + xx) * 4
        const k = 1 - a
        cv.px[i] = r * a + cv.px[i]! * k
        cv.px[i + 1] = g * a + cv.px[i + 1]! * k
        cv.px[i + 2] = b * a + cv.px[i + 2]! * k
        cv.px[i + 3] = a + cv.px[i + 3]! * k
      }
  }
}
function bbox(list: Canvas[]) {
  let x0 = Infinity, y0 = Infinity, x1 = -1, y1 = -1
  for (const cv of list)
    for (let y = 0; y < cv.h; y++)
      for (let x = 0; x < cv.w; x++)
        if (cv.px[(y * cv.w + x) * 4 + 3]! > 0.004) {
          if (x < x0) x0 = x
          if (x > x1) x1 = x
          if (y < y0) y0 = y
          if (y > y1) y1 = y
        }
  return x1 < 0 ? { x0: 0, y0: 0, w: 1, h: 1 } : { x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }
}

// ---- PNG -------------------------------------------------------------------
const CRC = new Uint32Array(256).map((_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
function crc(buf: Uint8Array) {
  let c = ~0
  for (const x of buf) c = CRC[(c ^ x) & 255]! ^ (c >>> 8)
  return ~c >>> 0
}
function chunk(type: string, data: Uint8Array) {
  const out = new Uint8Array(12 + data.length)
  const dv = new DataView(out.buffer)
  dv.setUint32(0, data.length)
  out.set(new TextEncoder().encode(type), 4)
  out.set(data, 8)
  dv.setUint32(8 + data.length, crc(out.subarray(4, 8 + data.length)))
  return out
}
// Straight-alpha RGBA bytes, colours snapped to `q` steps where nearly clear,
// so the deflate finds runs in soft glows.
function png(w: number, h: number, rgba: Uint8Array): string {
  const raw = new Uint8Array((w * 4 + 1) * h)
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 1 // Sub filter
    for (let x = 0; x < w * 4; x++) {
      const v = rgba[y * w * 4 + x]!
      const left = x >= 4 ? rgba[y * w * 4 + x - 4]! : 0
      raw[y * (w * 4 + 1) + 1 + x] = (v - left) & 255
    }
  }
  const ih = new Uint8Array(13)
  const dv = new DataView(ih.buffer)
  dv.setUint32(0, w)
  dv.setUint32(4, h)
  ih[8] = 8
  ih[9] = 6
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', new Uint8Array())]
  return Buffer.concat(parts).toString('base64')
}
function bytes(cv: Canvas, b: { x0: number; y0: number; w: number; h: number }, into: Uint8Array, at: number, stride: number) {
  for (let y = 0; y < b.h; y++)
    for (let x = 0; x < b.w; x++) {
      const i = ((y + b.y0) * cv.w + x + b.x0) * 4
      const a = cv.px[i + 3]!
      const j = at + y * stride + x * 4
      if (a <= 0.004) continue
      // Snap faint pixels harder: nobody can see the difference, deflate can.
      const q = a < 0.25 ? 16 : a < 0.6 ? 8 : 1
      for (let c = 0; c < 3; c++) into[j + c] = Math.min(255, Math.round(cv.px[i + c]! / a / q) * q)
      into[j + 3] = Math.round(a * 255)
    }
}

// A sheet: every frame cropped to the frames' common box, laid in a grid.
type Sheet = { png: string; n: number; cols: number; w: number; h: number; ox: number; oy: number; s: number; fps: number }
function sheet(frames: Canvas[], s: number, ox: number, oy: number, fps: number): Sheet {
  const b = bbox(frames)
  const cols = Math.max(1, Math.min(frames.length, Math.floor(4000 / b.w)))
  const rows = Math.ceil(frames.length / cols)
  const W = cols * b.w
  const H = rows * b.h
  const rgba = new Uint8Array(W * H * 4)
  frames.forEach((cv, i) => bytes(cv, b, rgba, ((Math.floor(i / cols) * b.h) * W + (i % cols) * b.w) * 4, W * 4))
  // ox, oy: where the cell's top-left is, in the sheet's own units.
  return { png: png(W, H, rgba), n: frames.length, cols, w: b.w, h: b.h, ox: ox + b.x0 / s, oy: oy + b.y0 / s, s, fps }
}

// ---- Clawd ------------------------------------------------------------------
// Two canvas pixels to a Clawd pixel: one to each cell of the app's frames.
const S = 2
// Clawd's frames, as the form wears them, anchored where his feet's left
// edge stands at x 0 and the ground at y 0.
function body(level: Level, tint?: string): Sheet {
  const form = FORMS[level]
  const frames: Canvas[] = []
  for (let f = 0; f < FRAMES.length; f++) {
    const cv = canvas(32 * S, 32 * S)
    // Origin: 6 Clawd pixels left of the frame's box, 26 above the ground.
    drawClawd(painter(cv, S, -6, -26), f, form.eye, form.rim, form.hair, 0, 0, 0, tint, tint ? 1 : 0)
    frames.push(cv)
  }
  return sheet(frames, S, -6, -26, 12.5)
}
// Blends two renders so the loop's last frame runs into its first.
function seamless(a: Canvas, b: Canvas, u: number): Canvas {
  const out = canvas(a.w, a.h)
  for (let i = 0; i < out.px.length; i++) out.px[i] = a.px[i]! * (1 - u) + b.px[i]! * u
  return out
}
const LOOP = 32 // frames, at the sprite's 80 ms: 2.56 s, three Kioken surges
function aura(level: Level, working: boolean, front: boolean): Sheet | undefined {
  const form = FORMS[level]
  const rec = { isWorking: working, strip: 0.25 } as Rec
  const D = form.pulse ? (form.pulse * 3) / LOOP : 0.08
  const render = (i: number) => {
    const cv = canvas(64 * S, 44 * S)
    const put = painter(cv, S, -32, -42)
    const t = i * D + 10
    if (front) drawInFront(put, form, 1, 0, 0, t, i + 1000)
    else drawBehind(put, form, 1, 0, 0, t, i + 1000, rec)
    return cv
  }
  const frames: Canvas[] = []
  for (let i = 0; i < LOOP; i++) frames.push(seamless(render(i), render(i - LOOP), i / LOOP))
  if (bbox(frames).w <= 1) return undefined
  return sheet(frames, S, -32, -42, 12.5)
}

// ---- pixelfx -----------------------------------------------------------------
function effect(mod: { meta: { size: number[]; origin: number[]; duration: number } }, options: Record<string, unknown>, fps: number): Sheet {
  const [w = 64, h = 64] = mod.meta.size
  const [ox = w / 2, oy = h] = mod.meta.origin
  const frame = createFrame(w, h, -ox, -oy)
  const fx = createFx(mod as never, { x: 0, y: 0, ...options })
  const frames: Canvas[] = []
  const n = Math.ceil(mod.meta.duration * fps)
  const rgba = new Uint8ClampedArray(w * h * 4)
  for (let i = 0; i < n; i++) {
    if (i > 0) fx.update(1 / fps)
    clearFrame(frame)
    fx.draw(frame, 'back')
    fx.draw(frame, 'front')
    composite(frame, rgba, null, 1)
    const cv = canvas(w, h)
    for (let j = 0; j < w * h; j++) {
      const a = rgba[j * 4 + 3]! / 255
      for (let c = 0; c < 3; c++) cv.px[j * 4 + c] = rgba[j * 4 + c]! * a
      cv.px[j * 4 + 3] = a
    }
    frames.push(cv)
  }
  return sheet(frames, 1, -ox, -oy, fps)
}

const out: Record<string, Sheet> = {}
for (const level of LEVELS) {
  out[`body.${level}`] = body(level)
  for (const working of [false, true]) {
    const a = aura(level, working, false)
    if (a) out[`behind.${level}.${working ? 'work' : 'idle'}`] = a
  }
  const f = aura(level, false, true)
  if (f) out[`front.${level}`] = f
}
out['body.ultra.tint'] = body('ultra', FORMS.ultra.tint)
out['fx.poof'] = effect(poof, {}, 20)
out['fx.spark'] = effect(hitSpark, { aim: -0.6, height: 14 }, 25)
out['fx.spark.ultra'] = effect(hitSpark, { aim: -0.6, height: 14, palette: ['#3a0710', '#a30d2a', '#e5263a', '#ff5c7a', '#ffb3c4', '#ffe0e8', '#ffffff'] }, 25)

let total = 0
const lines = Object.entries(out).map(([k, v]) => {
  total += v.png.length
  console.log(k.padEnd(24), `${v.n} x ${v.w}x${v.h}`.padEnd(16), `${(v.png.length / 1024).toFixed(1)} KB`)
  return `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`
})
console.log('total', (total / 1024).toFixed(0), 'KB')
writeFileSync(
  OUT,
  `// Pictures for the desktop scene (scene.ts): PNG sprite sheets, base64.\n// Generated by lab/bake/bake.ts; do not edit by hand.\n\nexport type Sheet = { png: string; n: number; cols: number; w: number; h: number; ox: number; oy: number; s: number; fps: number }\n\nexport const SHEETS: Record<string, Sheet> = {\n${lines.join('\n')}\n}\n`,
)
