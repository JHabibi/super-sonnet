// Renders one layer of the Pixi.js forms frame by frame for lab/bake: the
// aura and everything behind Clawd, or the sparks, stars and lightning in
// front of him, or the burst as he powers up. Over black, so the additive
// light can be taken back out as colour and alpha.
import { makeEnhanced, type Enhanced } from './enhanced'

type Level = 'low' | 'medium' | 'high' | 'xhigh' | 'max' | 'ultra'
export const COLS = 40, ROWS = 14, CENTER = 20
let e: Enhanced | undefined
let shown: string[] = []

;(window as any).setup = async (px: number) => {
  e = await makeEnhanced(COLS, ROWS, CENTER, px, '#000000')
  document.body.appendChild(e.app.canvas)
  return true
}
// Shows only the named parts.
;(window as any).layer = (names: string[]) => {
  shown = names
}
;(window as any).frame = (t: number, level: Level) => {
  if (!e) return
  for (const [k, c] of Object.entries(e.parts)) c.renderable = shown.includes(k)
  e.render(t, level as any, '', '#ffffff')
  return e.app.canvas.toDataURL('image/png')
}
