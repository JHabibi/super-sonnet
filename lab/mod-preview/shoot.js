// Renders the buds preview: node shoot.js video out.mp4 | node shoot.js stills t1 t2 ...
const { chromium } = require('playwright')
const { spawn } = require('child_process')
const FPS = 25 // one frame per half-frame tick of the sprite
const LEVELS = [[0, 'high'], [10.5, 'ultra'], [24.5, 'max']]
const CUES = [
  [1.0, 'spawn', 'a', 'Explore'], [1.0, 'spawn', 'b', 'Explore'], [1.0, 'spawn', 'c', 'general'],
  [4.5, 'spawn', 'd', 'Plan'],
  [7.0, 'finish', 'b', 'Explore'],
  [12.5, 'finish', 'a', 'Explore'], [12.6, 'finish', 'd', 'Plan'],
  [14.5, 'spawn', 'e', 'workflow'], [14.5, 'spawn', 'f', 'workflow'], [14.5, 'spawn', 'g', 'workflow'], [14.5, 'spawn', 'h', 'workflow'],
  [14.5, 'spawn', 'i', 'workflow'], [14.5, 'spawn', 'j', 'workflow'], [14.5, 'spawn', 'k', 'workflow'],
  [17.0, 'finish', 'c', 'general'],
  [19.6, 'finish', 'e', 'workflow'], [19.7, 'finish', 'f', 'workflow'], [19.8, 'finish', 'g', 'workflow'], [20.0, 'finish', 'h', 'workflow'],
  [20.1, 'finish', 'i', 'workflow'], [20.3, 'finish', 'j', 'workflow'], [20.4, 'finish', 'k', 'workflow'],
]
const END = Number(process.env.END || 29)
const lvAt = t => { let l = LEVELS[0][1]; for (const [a, b] of LEVELS) if (t >= a) l = b; return l }
;(async () => {
  const mode = process.argv[2]
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
  p.on('pageerror', e => console.log('ERR', e.message))
  await p.goto('file://' + __dirname + '/index.html')
  await p.evaluate(() => window.setup(32))
  const times = mode === 'stills' ? process.argv.slice(3).map(Number) : []
  const ff = mode === 'video' && spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'medium', '-movflags', '+faststart', process.argv[3]], { stdio: ['pipe', 'inherit', 'inherit'] })
  const live = new Map(); let lastEnd = -1e9, fired = 0, maxBoxes = 0, maxChars = 0
  const lines = []
  const end = mode === 'stills' ? Math.max(...times) : END
  for (let i = 0; i <= end * FPS; i++) {
    const t = i / FPS
    while (fired < CUES.length && CUES[fired][0] <= t) {
      const [, kind, id, what] = CUES[fired++]
      if (kind === 'spawn') live.set(id, what); else { live.delete(id); lastEnd = t }
      lines.push(`<div class="${kind}">${kind === 'spawn' ? 'agent.spawn ' : 'turn.complete '} ${what}</div>`)
      if (lines.length > 9) lines.shift()
    }
    const level = lvAt(t)
    const wide = live.size > 0 || t - lastEnd < 7
    const ids = [...live.keys()]
    const r = await p.evaluate(([l, a, w, log, hud, foot]) => {
      document.getElementById('log').innerHTML = log
      document.getElementById('hud').textContent = hud
      document.getElementById('foot').textContent = foot
      window.__m = []; window.__c = {}; const r = window.frame(l, a, w); r.m = JSON.stringify(window.__m) + JSON.stringify(window.__c); return r
    }, [level, ids, wide, lines.join(''), `${ids.length} subagent${ids.length === 1 ? '' : 's'} running`, level === 'ultra' ? 'UltraCode on: Kaioken form' : `Effort: ${level === 'xhigh' ? 'extra' : level}`])
    if (process.env.TRACE && i % 25 === 0) console.log(t.toFixed(1), level, ids.length, r.boxes, r.m)
    maxBoxes = Math.max(maxBoxes, r.boxes); maxChars = Math.max(maxChars, r.chars)
    if (ff) ff.stdin.write(await p.screenshot({ type: 'png' }))
    else if (times.some(x => Math.abs(x - t) < 0.5 / FPS)) await p.screenshot({ path: `${process.env.OUT || '.'}/buds_${t.toFixed(2)}.png` })
  }
  console.log('max boxes', maxBoxes, 'max chars', maxChars)
  if (ff) { ff.stdin.end(); await new Promise(r => ff.on('close', r)) }
  await b.close()
})()
