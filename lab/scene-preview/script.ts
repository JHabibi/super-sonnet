// The desktop scene (hooks/scene.ts) over a script of hook events: each event
// redraws it, as the hooks module would. Writes draws.json for shoot.js.
//   bun script.ts
import { writeFileSync } from 'node:fs'
import { type BudTimes, type Level, moreOf, scene, track } from '../../hooks/scene'

type Cue = { at: number; level?: Level; working?: boolean; spawn?: string[]; end?: string[] }
const CUES: Cue[] = [
  { at: 0, level: 'high', working: false },
  { at: 1.5, working: true },
  { at: 2.5, spawn: ['a', 'b', 'c'] },
  { at: 7, end: ['b'] },
  { at: 9.5, level: 'ultra' },
  { at: 11, spawn: ['d', 'e'] },
  { at: 14.5, end: ['a', 'c'] },
  { at: 18, end: ['d', 'e'] },
  { at: 22, working: false },
]
const END = Number(process.env.END ?? 25)
const INK: Record<Level, string> = { low: '#8c8c8c', medium: '#e9cf7a', high: '#ffc81a', xhigh: '#ffc81a', max: '#39beff', ultra: '#ff3355' }
const LABEL: Record<Level, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX', ultra: 'ULTRA' }

let level: Level = 'low'
let working = false
let ids: string[] = []
let buds: BudTimes[] = []
let lastEndAt = -Infinity
let from: Level | undefined
let changedAt: number | undefined
const T0 = 1000 // the session clock when the script starts, in seconds
const draws: { at: number; width: number; height: number; layers: string[] }[] = []
for (const c of CUES) {
  if (c.level && c.level !== level) {
    from = level
    changedAt = T0 + c.at
  }
  if (c.level) level = c.level
  if (c.working !== undefined) working = c.working
  if (c.spawn) ids = [...ids, ...c.spawn]
  if (c.end) {
    ids = ids.filter(i => !c.end?.includes(i))
    if (ids.length === 0) lastEndAt = c.at
  }
  const now = T0 + c.at
  buds = track(buds, ids, now)
  const wide = buds.length > 0 || c.at - lastEndAt < 7
  const s = scene({ level, isWorking: working, now, buds, more: moreOf(buds), wide, label: LABEL[level], ink: INK[level], from, changedAt })
  draws.push({ at: c.at, ...s })
  console.log(c.at, s.layers.map(l => l.length))
}
// The box narrows 7 s after the last bud went home.
if (lastEndAt > -Infinity && lastEndAt + 7 < END) {
  const now = T0 + lastEndAt + 7
  buds = track(buds, ids, now)
  const s = scene({ level, isWorking: working, now, buds, more: 0, wide: false, label: LABEL[level], ink: INK[level], from, changedAt })
  draws.push({ at: lastEndAt + 7, ...s })
  draws.sort((a, b) => a.at - b.at)
}
writeFileSync('draws.json', JSON.stringify({ end: END, draws }))
