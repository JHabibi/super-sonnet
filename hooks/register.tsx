import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Level } from '../types'
import { clawdSvg } from './svg-clawd'

const LEVELS: readonly Level[] = ['low', 'medium', 'high', 'xhigh', 'max']
const LABEL: Record<Level, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX' }
const INK: Record<Level, string> = {
  low: '#8c8c8c',
  medium: '#e9cf7a',
  high: '#ffc81a',
  xhigh: '#ffc81a',
  max: '#39beff',
}

// The sprite's box, in character cells; which of its columns Clawd stands
// on; and how far left of the message box's right edge that is.
const COLS = 23
const ROWS = 12
const CENTER = 12.5
const STAND = 12

const level = atom({ plugin: 'super-sonnet', key: 'level' } as const, 'low' as Level)

function asLevel(v: unknown): Level | undefined {
  return typeof v === 'string' && (LEVELS as readonly string[]).includes(v) ? (v as Level) : undefined
}

// The effort the app's picker last named, so only a change of it counts: a
// turn's own effort is the truth once one has run.
let lastPicked: Level | undefined
let hasPicked = false
let watch: { cancel: () => void } | undefined

// A cloud session's page runs no surface module, so the sprite can't load
// there: Clawd is drawn as an animated SVG in the band above the prompt
// instead, which the app plays itself. Also set when the sprite fails to load
// anywhere else.
let spriteFailed = false
let isCloud: boolean | undefined

async function drawsSvg($: EngineInterface): Promise<boolean> {
  isCloud ??= (await $.env.get('CLAUDE_CODE_REMOTE').catch(() => undefined)) === 'true'
  return spriteFailed || isCloud
}

// The effort picked for the next message, sent or not. The app hands the
// session its picker's choice as the `effortLevel` setting: read merged, and
// from the session's own layer in case only that one carries it. The setting
// has no word for `max`, which lives in the session alone: a setting that
// named a level and now names none means max.
async function sync($: EngineInterface): Promise<void> {
  let picked = asLevel(await $.settings.read({ key: 'effortLevel' }))
  if (!picked) {
    const layer: { effortLevel?: unknown } = await $.settings.read({ source: 'flag' })
    picked = asLevel(layer.effortLevel)
  }
  if (picked) hasPicked = true
  else if (hasPicked) picked = 'max'
  if (!picked || picked === lastPicked) return
  lastPicked = picked
  if ((await read($, level)) !== picked) await update($, level, () => picked)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const fromEnv = asLevel(await $.env.get('CLAUDE_CODE_EFFORT_LEVEL')) ?? asLevel(await $.env.get('CLAUDE_EFFORT'))
    if (fromEnv) await update($, level, () => fromEnv)
    await sync($).catch(() => {})
    watch?.cancel()
    watch = $.clock.every(700, () => void sync($).catch(() => {}))
    // The pane an earlier version of this mod opened.
    void $.ui.close({ id: 'super-saiyan' }).catch(() => {})

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await sync($).catch(() => {})

    return next(e)
  })

  // Each request of the main conversation carries the effort it was sent with.
  on('turn.step', async function* ($, e, next) {
    const sent = e.agentId ? undefined : asLevel(e.effort)
    if (sent && (await read($, level)) !== sent) await update($, level, () => sent)

    return yield* next(e)
  })

  // The sprite failed on this surface: fall back to the text Clawd, which the
  // engine draws when it redraws the site.
  on('ui.fault', async ($, e, next) => {
    if (!spriteFailed) $.ui.log(`super-sonnet: the sprite could not load (${e.reason}); drawing Clawd above the prompt`)
    spriteFailed = true
    $.ui.invalidate('ui.render')
    return next(e)
  })

  // Where the sprite can't run, Clawd plays as one animated SVG above the
  // prompt, built from the sprite's own frames for the current level.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || !(await drawsSvg($))) return next(e)
    const now = await read($, level)
    const { Box, Svg } = $.ui.resolve(e)
    if (!Svg) return next(e)
    const art = clawdSvg(now, LABEL[now], INK[now], COLS, ROWS, CENTER)
    return (
      <Box flexDirection="row" justifyContent="flex-end">
        <Svg source={art.svg} alt={`Clawd at ${LABEL[now]} effort`} width={art.width} height={art.height} />
      </Box>
    )
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const now = await read($, level)
    const label = LABEL[now]

    if (e.surface !== 'desktop') {
      // A terminal has no room for the sprite: the effort's name, in its color.
      const { Text } = $.ui.resolve(e)

      return e.props.maxColumns < label.length ? next(e) : <Text color={INK[now]}>{label}</Text>
    }

    const rows = Math.min(ROWS, e.props.floatRows)
    if (rows < 3) return next(e)
    const { Box, Client } = $.ui.resolve(e)

    if (await drawsSvg($)) return next(e)

    return (
      <Box width={0} height={1}>
        <Box position="absolute" anchor="above" left={-(STAND + CENTER)} mono width={COLS} height={rows}>
          <Client
            key="clawd"
            module="./sprite.ts"
            props={{
              level: now,
              label,
              ink: INK[now],
              rows,
              cols: COLS,
              center: CENTER,
              isWorking: e.props.isWorking,
            }}
            width={COLS}
            height={rows}
          />
        </Box>
      </Box>
    )
  })
}
