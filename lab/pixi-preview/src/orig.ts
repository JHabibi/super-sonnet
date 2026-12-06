// Runs the mod's real hooks/sprite.ts with a stand-in surface and paints its
// rectangles on a 2D canvas: the "before" half of the comparison.
import Sprite from '../../../hooks/sprite'

type El = { k: 'box' | 'text'; p: any }
const elements = {
  Box: (p: any): El => ({ k: 'box', p }),
  Text: (p: any): El => ({ k: 'text', p }),
}
export function makeOriginal(cols: number, rows: number, center: number) {
  let tick: (() => void) | undefined
  const surface: any = {
    state: undefined,
    rows,
    isWindowFocused: true,
    isMotionReduced: false,
    elements,
    every: (_ms: number, f: () => void) => { tick = f },
    setState: (v: number) => { surface.stateVal = v },
  }
  return {
    advance() { tick?.() },
    draw(ctx: CanvasRenderingContext2D, px: number, level: string, label: string, ink: string) {
      const root: El = (Sprite as any)({ level, label, ink, rows, cols, center, isWorking: false }, surface)
      const cw = px, rh = px * 2 // a cell is twice as tall as wide
      for (const c of root.p.children as El[]) {
        const p = c.p
        if (p.backgroundColor) {
          ctx.fillStyle = p.backgroundColor
          ctx.fillRect(p.left * cw, p.top * rh, p.width * cw, p.height * rh)
        } else if (p.children) {
          const t = p.children[0].p
          ctx.fillStyle = t.color
          ctx.font = `bold ${rh * 0.8}px "DejaVu Sans Mono", monospace`
          ctx.textBaseline = 'top'
          ctx.fillText(t.children, p.left * cw, p.top * rh + rh * 0.1)
        }
      }
    },
  }
}
