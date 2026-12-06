// Runs the mod's real hooks/sprite.ts (and hooks/buds.ts) with a stand-in
// surface and paints its boxes on a 2D canvas, as the desktop app would.
import Sprite from '../../hooks/sprite'

type El = { k: 'box' | 'text'; p: any }
const elements = { Box: (p: any): El => ({ k: 'box', p }), Text: (p: any): El => ({ k: 'text', p }) }
const LABEL: Record<string, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX', ultra: 'ULTRA' }
const INK: Record<string, string> = { low: '#8c8c8c', medium: '#e9cf7a', high: '#ffc81a', xhigh: '#ffc81a', max: '#39beff', ultra: '#ff3355' }
const ROWS = 12, COLS = 23, CENTER = 12.5, WIDE = 44

;(window as any).setup = (cw: number) => {
  let tick: (() => void) | undefined
  const surface: any = {
    state: undefined, rows: ROWS, columns: WIDE, isWindowFocused: true, isMotionReduced: false, beneath: [], elements,
    every: (_ms: number, f: () => void) => { tick = f; return () => {} },
    setState: (v: number) => { surface.state = v; surface.dirty = true },
  }
  const cv = document.getElementById('cv') as HTMLCanvasElement
  const rh = cw * 2
  cv.width = WIDE * cw
  cv.height = ROWS * rh
  const ctx = cv.getContext('2d')!
  let boxes = 0, chars = 0
  ;(window as any).frame = (level: string, agents: string[], wide: boolean) => {
    tick?.()
    const cols = wide ? WIDE : COLS
    const center = CENTER + (cols - COLS)
    surface.columns = cols
    const root: El = (Sprite as any)({ level, label: LABEL[level], ink: INK[level], rows: ROWS, cols, center, isWorking: true, agents }, surface)
    boxes = root.p.children.length
    chars = JSON.stringify(root).length
    ctx.clearRect(0, 0, cv.width, cv.height)
    const ox = (WIDE - cols) * cw
    // The region the sprite may draw in, faintly, so a widening shows.
    ctx.strokeStyle = '#ffffff14'
    ctx.setLineDash([6, 6])
    ctx.strokeRect(ox + 0.5, 0.5, cols * cw - 1, ROWS * rh - 1)
    ctx.setLineDash([])
    for (const c of root.p.children as El[]) {
      const p = c.p
      if (p.backgroundColor) {
        ctx.fillStyle = p.backgroundColor
        ctx.fillRect(ox + p.left * cw, p.top * rh, p.width * cw, p.height * rh)
      } else if (p.children) {
        const t = p.children[0].p
        ctx.fillStyle = t.color
        ctx.font = `${t.weight === 'bold' ? 'bold ' : ''}${rh * 0.62}px "DejaVu Sans Mono", monospace`
        ctx.textBaseline = 'top'
        ctx.fillText(t.children, ox + p.left * cw, p.top * rh + rh * 0.18)
      }
    }
    return { boxes, chars }
  }
  return true
}
