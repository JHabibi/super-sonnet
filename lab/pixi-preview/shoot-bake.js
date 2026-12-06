// Renders the Pixi.js forms' layers to PNG frames for lab/bake/pixi.py.
//   node shoot-bake.js <out dir>
const { chromium } = require('playwright')
const fs = require('fs')
const OUT = process.argv[2] || '/tmp/pixi-bake'
const PX = 10 // canvas pixels to a cell: 6 to a Clawd pixel
const FPS = 25
const N = 64 // one loop: 2.56 s, three Kioken surges
const LEVELS = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra']
const LAYERS = { back: ['fxBack', 'chips'], front: ['fxFront'] }

async function page(browser) {
  const p = await browser.newPage({ viewport: { width: 420, height: 300 } })
  p.on('pageerror', e => console.log('ERR', e.message))
  await p.goto('file://' + __dirname + '/bake.html')
  await p.evaluate(px => window.setup(px), PX)
  return p
}
const save = (dir, j, url) => fs.writeFileSync(`${dir}/${String(j).padStart(3, '0')}.png`, Buffer.from(url.split(',')[1], 'base64'))

;(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
  for (const level of LEVELS) {
    for (const [name, parts] of Object.entries(LAYERS)) {
      const dir = `${OUT}/${name}.${level}`
      fs.mkdirSync(dir, { recursive: true })
      const p = await page(browser)
      await p.evaluate(parts => window.layer(parts), parts)
      // Into the form and settled, then two loops' worth, for a seamless join.
      let t = 0
      for (; t < 3; t += 1 / FPS) await p.evaluate(([t, l]) => window.frame(t, l), [t, level])
      for (let j = 0; j <= 2 * N; j++) save(dir, j, await p.evaluate(([t, l]) => window.frame(t, l), [3 + j / FPS, level]))
      await p.close()
      console.log(dir)
    }
    if (level === 'low') continue
    // The power-up: from low into this form, the flash and the burst.
    const dir = `${OUT}/up.${level}`
    fs.mkdirSync(dir, { recursive: true })
    const p = await page(browser)
    await p.evaluate(() => window.layer(['fxFront', 'flashG']))
    for (let t = 0; t < 1; t += 1 / FPS) await p.evaluate(t => window.frame(t, 'low'), t)
    for (let j = 0; j < 1.4 * FPS; j++) save(dir, j, await p.evaluate(([t, l]) => window.frame(t, l), [1 + j / FPS, level]))
    await p.close()
    console.log(dir)
  }
  await browser.close()
})()
