// Clawd drawn with half-block characters, for surfaces that run no surface
// module (a cloud session's page). Each character is two square pixels: the
// top one in its color, the bottom one in its background.
import { BOX, FRAMES } from './clawd-frames'

const INK = ['', '#d97757', '#be694d', '#141413', '#8b8b8b', '#d97757']
const STEP = 2 // frame cells per text pixel

export type Run = { text: string; color?: string; backgroundColor?: string }

function grid(frame: string): number[][] {
  const g: number[][] = Array.from({ length: BOX.height }, () => new Array(BOX.width).fill(0))
  for (let i = 0; i + 4 < frame.length; i += 5) {
    const v = (k: number) => parseInt(frame.charAt(i + k), 36)
    const [x, y, w, h, c] = [v(0), v(1), v(2), v(3), v(4)]
    for (let yy = y; yy < y + h && yy < BOX.height; yy++)
      for (let xx = x; xx < x + w && xx < BOX.width; xx++) { const row = g[yy]; if (row && xx >= 0) row[xx] = c }
  }
  return g
}

// The most common non-empty color in each STEP square, if it covers enough.
function pixels(g: number[][]): string[][] {
  const W = Math.ceil(BOX.width / STEP)
  const H = Math.ceil(BOX.height / STEP)
  const out: string[][] = []
  for (let py = 0; py < H; py++) {
    const row: string[] = []
    for (let px = 0; px < W; px++) {
      const count: Record<number, number> = {}
      let filled = 0
      for (let dy = 0; dy < STEP; dy++)
        for (let dx = 0; dx < STEP; dx++) {
          const c = g[py * STEP + dy]?.[px * STEP + dx] ?? 0
          if (c) { filled++; count[c] = (count[c] ?? 0) + 1 }
        }
      let best = 0
      for (const k of Object.keys(count)) if (!best || (count[+k] ?? 0) > (count[best] ?? 0)) best = +k
      if ((count[3] ?? 0) >= 1) best = 3 // keep the eyes
      row.push(filled >= 2 ? INK[best] ?? '' : '')
    }
    out.push(row)
  }
  // Trim empty rows and columns.
  while (out[0]?.every(c => !c)) out.shift()
  while (out[out.length - 1]?.every(c => !c)) out.pop()
  return out
}

let cached: string[][] | undefined
export function clawdPixels(): string[][] {
  return (cached ??= pixels(grid(FRAMES[0] ?? '')))
}

// Pixel rows to text rows of runs, two pixel rows per text row.
export function toRuns(px: string[][]): Run[][] {
  const rows: Run[][] = []
  const width = Math.max(...px.map(r => r.length))
  for (let y = 0; y < px.length; y += 2) {
    const runs: Run[] = []
    for (let x = 0; x < width; x++) {
      const top = px[y]?.[x] ?? ''
      const bottom = px[y + 1]?.[x] ?? ''
      const run: Run = top && bottom ? { text: '▀', color: top, backgroundColor: bottom }
        : top ? { text: '▀', color: top }
        : bottom ? { text: '▄', color: bottom }
        : { text: ' ' }
      const last = runs[runs.length - 1]
      if (last && last.color === run.color && last.backgroundColor === run.backgroundColor) last.text += run.text
      else runs.push(run)
    }
    rows.push(runs)
  }
  return rows
}
