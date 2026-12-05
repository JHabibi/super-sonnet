// Every form at once: the mod's box sprites on top, the Pixi.js versions below.
import { makeOriginal } from './orig'
import { makeEnhanced } from './enhanced'

const COLS = 23, ROWS = 12, CENTER = 12.5
const LEVELS = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra'] as const
const LABEL: Record<string, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX', ultra: 'ULTRA' }
const INK: Record<string, string> = { low: '#8c8c8c', medium: '#e9cf7a', high: '#ffc81a', xhigh: '#ffc81a', max: '#39beff', ultra: '#ff3355' }
const BG = '#1f1e1d'
const OFFSET = 60

;(window as any).setup = async (px: number) => {
  const top = document.getElementById('top')!
  const bottom = document.getElementById('bottom')!
  const origs = LEVELS.map(level => {
    const o = makeOriginal(COLS, ROWS, CENTER)
    const cv = document.createElement('canvas')
    cv.width = COLS * px
    cv.height = ROWS * px * 2
    top.appendChild(cv)
    const ctx = cv.getContext('2d')!
    o.draw(ctx, px, level, LABEL[level]!, INK[level]!) // registers its ticker at this form, no fade
    for (let i = 0; i < OFFSET; i++) o.advance()
    return { o, ctx, cv, level, n: OFFSET }
  })
  const enhs = []
  for (const level of LEVELS) {
    const e = await makeEnhanced(COLS, ROWS, CENTER, px, BG)
    bottom.appendChild(e.app.canvas)
    // Settle into the form before the video starts.
    for (let t = -3; t < 0; t += 1 / 15) e.render(t + OFFSET * 0.08, level as any, LABEL[level]!, INK[level]!)
    enhs.push({ e, level })
  }
  ;(window as any).frame = (t: number) => {
    for (const s of origs) {
      const want = OFFSET + Math.floor(t / 0.08 + 1e-6)
      while (s.n < want) { s.o.advance(); s.n++ }
      s.ctx.fillStyle = BG
      s.ctx.fillRect(0, 0, s.cv.width, s.cv.height)
      s.o.draw(s.ctx, px, s.level, LABEL[s.level]!, INK[s.level]!)
    }
    for (const { e, level } of enhs) e.render(t + OFFSET * 0.08, level as any, LABEL[level]!, INK[level]!)
  }
  return true
}
