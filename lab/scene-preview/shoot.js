// Plays draws.json (from script.ts) in Chromium, each Svg stepped to the
// frame's time with setCurrentTime, and pipes the frames to ffmpeg.
//   node shoot.js out.mp4 [fps]      node shoot.js stills dir t1 t2 ...
const { chromium } = require('playwright')
const { spawn } = require('child_process')
const fs = require('fs')

const { end, draws } = JSON.parse(fs.readFileSync(__dirname + '/draws.json', 'utf8'))
const [mode, ...rest] = process.argv.slice(2)
const FPS = 25
// The desktop page and its band, which the app sets on a grey plate (#212121 on
// #151515, about 10 px a side and 13 px above and below); the row and an
// absolute layer behind the pictures paint the page colour over all of it, as
// hooks/register.tsx asks (a row is about 18 px here), and the pictures drop through the bottom padding and the 16 px
// under the plate (as a screenshot from the app measured) onto the message box.
const PAGE = `<!doctype html><html><body style="margin:0;background:#151515;width:640px;height:300px;position:relative;font:13px ui-sans-serif,system-ui">
<div style="position:absolute;left:24px;right:24px;bottom:100px;background:#212121;border-radius:12px;padding:13px 10px"><div id="band" style="position:relative;display:flex;justify-content:flex-end;background:#151515;margin:0 -10px"><div style="position:absolute;top:-36px;bottom:-36px;left:0;right:0;background:#151515"></div><div id="stage" style="position:relative;margin-right:10px;top:33px"></div></div></div>
<div style="position:absolute;left:24px;right:24px;bottom:20px;height:64px;border:1px solid #3a3a3a;border-radius:14px;background:#1e1e1e;color:#8b8b85;padding:12px 14px;box-sizing:border-box">Reply to Claude...</div>
</body></html>`

;(async () => {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 640, height: 300 }, deviceScaleFactor: 2 })
  await page.setContent(PAGE)
  let shown = -1
  async function at(t) {
    let i = 0
    for (let j = 0; j < draws.length; j++) if (draws[j].at <= t) i = j
    if (i !== shown) {
      shown = i
      const d = draws[i]
      await page.evaluate(d => {
        const st = document.getElementById('stage')
        st.innerHTML = d.layers.map((l, i) => (i ? `<div style="position:absolute;left:0;top:0">${l}</div>` : l)).join('')
        for (const s of st.querySelectorAll('svg')) s.pauseAnimations()
      }, d)
    }
    await page.evaluate(dt => {
      // Chromium keeps a clock in every svg element, nested ones too.
      for (const s of document.querySelectorAll('#stage svg')) s.setCurrentTime(dt)
    }, t - draws[shown].at)
  }
  if (mode === 'stills') {
    const [dir, ...times] = rest
    fs.mkdirSync(dir, { recursive: true })
    for (const t of times.map(Number)) {
      await at(t)
      await page.screenshot({ path: `${dir}/t${t}.png` })
    }
  } else {
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-movflags', '+faststart', mode], { stdio: ['pipe', 'inherit', 'inherit'] })
    for (let n = 0; n < end * FPS; n++) {
      await at(n / FPS)
      const png = await page.screenshot()
      if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once('drain', r))
    }
    ff.stdin.end()
    await new Promise(r => ff.on('close', r))
  }
  await browser.close()
})()
