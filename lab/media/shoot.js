// The README's GIFs, from the mod's own sprite code drawn box by box as the
// desktop app draws it:
//   bun build page.ts --target=browser --format=iife --outfile=page.js
//   node shoot.js forms ../../media/forms.gif
//   node shoot.js buds ../../media/buds.gif
//   node shoot.js demo ../../media/demo.gif
const { chromium } = require('playwright')
const { spawnSync } = require('child_process')
const fs = require('fs')
const os = require('os')
const path = require('path')
const FPS = 12.5 // two of the sprite's half-frame ticks a frame

const FORMS = [['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['xhigh', 'Extra'], ['max', 'Max'], ['ultra', 'UltraCode']]
// The buds clip: [time, what].
const CUES = [
  [0.6, 'spawn', 'a'], [0.6, 'spawn', 'b'], [0.6, 'spawn', 'c'],
  [4.6, 'finish', 'b'],
  [6.2, 'ultra'],
  [7.4, 'spawn', 'd'], [7.4, 'spawn', 'e'],
  [11.0, 'finish', 'a'], [11.4, 'finish', 'c'],
  [13.2, 'finish', 'd'], [13.5, 'finish', 'e'],
]

;(async () => {
  const [mode, out] = process.argv.slice(2)
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clawd-'))
  const b = await chromium.launch()
  let frames = 0
  if (mode === 'forms') {
    const p = await b.newPage({ viewport: { width: 1352, height: 400 } })
    await p.goto('file://' + __dirname + '/forms.html')
    await p.evaluate(forms => {
      const row = document.getElementById('row')
      window.draws = forms.map(([level, name]) => {
        const card = document.createElement('div')
        card.className = 'card'
        const cv = document.createElement('canvas')
        card.append(cv)
        card.insertAdjacentHTML('beforeend', `<div class="bar"></div><div class="cap">${name}</div>`)
        row.append(card)
        const draw = window.sprite(cv, 14, 14)
        return () => draw(level, [], false)
      })
    }, FORMS)
    const box = await p.evaluate(() => { const row = document.getElementById('row'); const r = row.getBoundingClientRect(); return { x: 0, y: 0, width: Math.ceil(row.lastChild.getBoundingClientRect().right + 20), height: Math.ceil(r.height) } })
    // Settle the power-up, then a loop's worth.
    for (let i = 0; i < 60; i++) await p.evaluate(() => window.draws.forEach(d => d()))
    for (let i = 0; i < 4 * FPS; i++) {
      await p.evaluate(() => window.draws.forEach(d => { d(); d() }))
      await p.screenshot({ path: `${tmp}/f${String(frames++).padStart(4, '0')}.png`, clip: box })
    }
  } else if (mode === 'demo') {
    // The effort going up a step at a time, then UltraCode.
    const STEPS = [[0, 'low', 'Effort: low'], [2.2, 'medium', 'Effort: medium'], [4.4, 'high', 'Effort: high'], [6.6, 'xhigh', 'Effort: extra'], [8.8, 'max', 'Effort: max'], [11.0, 'ultra', 'UltraCode on']]
    const p = await b.newPage({ viewport: { width: 760, height: 340 } })
    await p.goto('file://' + __dirname + '/buds.html')
    await p.evaluate(() => { const d = window.sprite(document.getElementById('cv'), 16, 14); window.draw = d })
    for (let i = 0; i < 13.6 * FPS; i++) {
      const t = i / FPS
      let step = STEPS[0]
      for (const s of STEPS) if (t >= s[0]) step = s
      await p.evaluate(([l, tag]) => { document.getElementById('tag').textContent = tag; window.draw(l, [], false); window.draw(l, [], false) }, [step[1], step[2]])
      await p.screenshot({ path: `${tmp}/f${String(frames++).padStart(4, '0')}.png` })
    }
  } else {
    const p = await b.newPage({ viewport: { width: 760, height: 340 } })
    await p.goto('file://' + __dirname + '/buds.html')
    await p.evaluate(() => { const d = window.sprite(document.getElementById('cv'), 16, 25); window.draw = d })
    const live = []
    let level = 'high', fired = 0, lastEnd = -1e9
    const end = 18.5
    for (let i = 0; i < end * FPS; i++) {
      const t = i / FPS
      while (fired < CUES.length && CUES[fired][0] <= t) {
        const [, kind, id] = CUES[fired++]
        if (kind === 'spawn') live.push(id)
        else if (kind === 'finish') { live.splice(live.indexOf(id), 1); lastEnd = t }
        else level = 'ultra'
      }
      const wide = live.length > 0 || t - lastEnd < 7
      const tag = `${level === 'ultra' ? 'UltraCode on' : 'Effort: high'}  ·  ${live.length} subagent${live.length === 1 ? '' : 's'}`
      await p.evaluate(([l, a, w, tag]) => { document.getElementById('tag').textContent = tag; window.draw(l, a, w); window.draw(l, a, w) }, [level, [...live], wide, tag])
      await p.screenshot({ path: `${tmp}/f${String(frames++).padStart(4, '0')}.png` })
    }
  }
  await b.close()
  const run = args => { const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...args], { stdio: 'inherit' }); if (r.status) process.exit(r.status) }
  run(['-framerate', String(FPS), '-i', `${tmp}/f%04d.png`, '-vf', 'palettegen=max_colors=128:stats_mode=diff', `${tmp}/pal.png`])
  run(['-framerate', String(FPS), '-i', `${tmp}/f%04d.png`, '-i', `${tmp}/pal.png`, '-lavfi', 'paletteuse=dither=none:diff_mode=rectangle', '-loop', '0', out])
  fs.rmSync(tmp, { recursive: true })
  console.log(out, frames, 'frames')
})()
