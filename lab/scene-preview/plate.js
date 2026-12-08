// Before and after for the desktop band's grey plate (measured in
// anthropics/claude-code#99424: #212121 on a #151515 page, about 10 px a side,
// 13 px above and below), from draws.json.
//   node plate.js draws.json out.png <seconds>
const { chromium } = require('playwright')
const fs = require('fs')
const { draws } = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const out = process.argv[3], T = Number(process.argv[4] ?? 4)
let i = 0; for (let j = 0; j < draws.length; j++) if (draws[j].at <= T) i = j
const d = draws[i]
const stage = d.layers.map((l, k) => (k ? `<div style="position:absolute;left:0;top:0">${l}</div>` : l)).join('')
const pane = (after, label) => `
<div style="position:relative;height:290px;background:#151515">
 <div style="position:absolute;left:24px;top:14px;color:#9a9a94;font:600 14px system-ui">${label}</div>
 <div style="position:absolute;left:24px;right:24px;bottom:96px;background:#212121;border-radius:12px;padding:13px 10px;overflow:hidden">
  <div style="display:flex;justify-content:flex-end;${after ? 'background:#151515;margin:0 -16px;padding:0 16px' : ''}"><div class="st" style="position:relative">${stage}</div></div>
 </div>
 <div style="position:absolute;left:24px;right:24px;bottom:20px;height:64px;border:1px solid #3a3a3a;border-radius:14px;background:#1e1e1e;color:#8b8b85;padding:12px 14px;box-sizing:border-box;font:14px system-ui">Reply to Claude...</div>
</div>`
;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 760, height: 580 }, deviceScaleFactor: 2 })
  await p.setContent(`<body style="margin:0">${pane(false, 'Before: the app grey plate around the band')}${pane(true, 'After: the row paints the page colour over the plate')}</body>`)
  await p.evaluate(dt => { for (const s of document.querySelectorAll('.st svg')) { s.pauseAnimations(); s.setCurrentTime(dt) } }, T - d.at)
  await p.screenshot({ path: out })
  await b.close()
})()
