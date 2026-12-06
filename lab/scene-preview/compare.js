// The six forms as the desktop app now draws them, over the Pixi.js row of a
// reference video: node compare.js <reference.mov> out.mp4 [seconds]
const { chromium } = require('playwright')
const { spawn } = require('child_process')
const fs = require('fs')
const forms = JSON.parse(fs.readFileSync(__dirname + '/forms.json', 'utf8'))
const [ref, out, secs = '20'] = process.argv.slice(2)
const FPS = 30
;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1280, height: 250 }, deviceScaleFactor: 1 })
  // Shown at the reference's scale (5.2 pixels to a Clawd pixel, against the
  // app's 3), Clawd where its tiles have him.
  const Z = 5.2 / 3
  const tiles = forms.map(f => `<div style="position:relative;width:200px;height:209px;background:#262624;border:1px solid #333;border-radius:8px;overflow:hidden"><div style="position:absolute;left:${100 - (f.width - 19 * 3) * Z}px;bottom:2px;width:${f.width}px;height:${f.height}px;transform:scale(${Z});transform-origin:0 100%">${f.layers.map((l, i) => `<div style="position:absolute;left:0;top:0">${l}</div>`).join('')}</div></div>`).join('')
  await p.setContent(`<body style="margin:0;background:#141413;font:600 15px system-ui;color:#ddd"><div style="padding:4px 20px">Desktop app, this release · the Pixi.js frames, played as an animated picture (shown at the same scale)</div><div style="display:flex;gap:9px;padding:0 18px">${tiles}</div></body>`)
  await p.evaluate(() => document.querySelectorAll('svg').forEach(s => s.pauseAnimations()))
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', ref,
    '-filter_complex', `[1:v]crop=1280:250:0:362,fps=${FPS}[r];[0:v][r]vstack,format=yuv420p[v]`, '-map', '[v]', '-t', secs, '-c:v', 'libx264', '-crf', '17', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] })
  for (let n = 0; n < Number(secs) * FPS; n++) {
    await p.evaluate(t => document.querySelectorAll('svg').forEach(s => s.setCurrentTime(t)), n / FPS)
    if (!ff.stdin.write(await p.screenshot())) await new Promise(r => ff.stdin.once('drain', r))
  }
  ff.stdin.end()
  await new Promise(r => ff.on('close', r))
  await b.close()
})()
