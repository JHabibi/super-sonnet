// Draws the mod's real hooks/sprite.ts into any number of canvases, each its
// own surface, for the README's GIFs (see shoot.js).
import Sprite from '../../hooks/sprite'

type El = { k: 'box' | 'text'; p: any }
const elements = { Box: (p: any): El => ({ k: 'box', p }), Text: (p: any): El => ({ k: 'text', p }) }
const LABEL: Record<string, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX', ultra: 'ULTRA' }
const INK: Record<string, string> = { low: '#8c8c8c', medium: '#e9cf7a', high: '#ffc81a', xhigh: '#ffc81a', max: '#39beff', ultra: '#ff3355' }
// The box register.tsx gives the sprite.
const ROWS = 8, COLS = 14, CENTER = 7, WIDE = 25

;(window as any).sprite = (cv: HTMLCanvasElement, cw: number, maxCols: number) => {
  let tick: (() => void) | undefined
  const surface: any = {
    state: undefined, rows: ROWS, columns: maxCols, isWindowFocused: true, isMotionReduced: false, beneath: [], elements,
    every: (_ms: number, f: () => void) => { tick = f; return () => {} },
    setState: (v: number) => { surface.state = v },
  }
  const rh = cw * 2
  cv.width = maxCols * cw
  cv.height = ROWS * rh
  const ctx = cv.getContext('2d')!
  return (level: string, agents: string[], wide: boolean) => {
    tick?.()
    const cols = wide ? Math.min(WIDE, maxCols) : COLS
    const center = CENTER + (cols - COLS)
    surface.columns = cols
    const root: El = (Sprite as any)({ level, label: LABEL[level], ink: INK[level], rows: ROWS, cols, center, isWorking: true, agents }, surface)
    ctx.clearRect(0, 0, cv.width, cv.height)
    const ox = (maxCols - cols) * cw
    for (const c of root.p.children as El[]) {
      const p = c.p
      if (!p.backgroundColor) continue
      ctx.fillStyle = p.backgroundColor
      ctx.fillRect(ox + p.left * cw, p.top * rh, p.width * cw, p.height * rh)
    }
  }
}
