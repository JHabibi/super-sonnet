import { makeOriginal } from './orig'
import { makeEnhanced } from './enhanced'

const COLS = 23, ROWS = 12, CENTER = 12.5
const LABEL: Record<string, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX', ultra: 'ULTRA' }
const INK: Record<string, string> = { low: '#8c8c8c', medium: '#e9cf7a', high: '#ffc81a', xhigh: '#ffc81a', max: '#39beff', ultra: '#ff3355' }
const BG = '#1f1e1d'
const OFFSET = 60 // ticks, so Clawd's Laptop loop starts early in the video

;(window as any).setup = async (px: number, soloPx: number) => {
  const orig = makeOriginal(COLS, ROWS, CENTER)
  const scratch = document.createElement('canvas').getContext('2d')!
  orig.draw(scratch, px, 'low', 'LOW', INK.low!) // first render registers the mod's ticker
  for (let i = 0; i < OFFSET; i++) orig.advance()
  let origN = OFFSET
  const cv = document.getElementById('orig') as HTMLCanvasElement
  cv.width = COLS * px
  cv.height = ROWS * px * 2
  const ctx = cv.getContext('2d')!
  const enh = await makeEnhanced(COLS, ROWS, CENTER, px, BG)
  document.getElementById('enh')!.appendChild(enh.app.canvas)
  const solo = await makeEnhanced(COLS, ROWS, CENTER, soloPx, BG)
  document.getElementById('solo')!.appendChild(solo.app.canvas)
  ;(window as any).frame = (t: number, level: string, mode: 'side' | 'solo' | 'kio') => {
    document.body.dataset.mode = mode
    for (const el of document.querySelectorAll('[data-level]')) (el as HTMLElement).classList.toggle('on', (el as HTMLElement).dataset.level === level)
    if (mode === 'side') {
      const want = OFFSET + Math.floor(t / 0.08 + 1e-6)
      while (origN < want) { orig.advance(); origN++ }
      ctx.fillStyle = BG
      ctx.fillRect(0, 0, cv.width, cv.height)
      orig.draw(ctx, px, level, LABEL[level]!, INK[level]!)
      enh.render(t + OFFSET * 0.08, level as any, LABEL[level]!, INK[level]!)
    } else {
      solo.render(t + OFFSET * 0.08, level as any, LABEL[level]!, INK[level]!)
    }
  }
  return true
}
