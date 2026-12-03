import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Level } from '../types'
import Sprite from './sprite'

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

// A cloud session's page runs no surface module, so the animated sprite can't
// load there: draw Clawd in text instead. Also set when the sprite fails to
// load anywhere else.
let textOnly = false
let isCloud: boolean | undefined

async function drawsText($: EngineInterface): Promise<boolean> {
  isCloud ??= (await $.env.get('CLAUDE_CODE_REMOTE').catch(() => undefined)) === 'true'
  return textOnly || isCloud
}

// The sprite, run by the hooks module itself where the page runs no surface
// module (a cloud session's): the same code and boxes, its frames driven by
// the engine's clock and sent as redraws, ten a second at most.
const REDRAW_MS = 100
let tick: (() => void) | undefined
let ticking: { cancel: () => void } | undefined
const hosted = {
  elements: {} as Record<string, unknown>,
  rows: 0,
  state: undefined as number | undefined,
  isMotionReduced: false,
  isWindowFocused: true,
  every: (_ms: number, fn: () => void) => {
    tick = fn
    return { cancel() {} }
  },
  setState: () => {},
}

function hostedSprite(e: unknown, $: EngineInterface, props: Parameters<typeof Sprite>[0]) {
  const { Box, Text } = $.ui.resolve(e as never)
  const wrap = (T: unknown) => (p: Record<string, unknown>) => {
    const { children, ...rest } = p
    const kids = children === undefined ? [] : Array.isArray(children) ? children : [children]
    return h(T as never, rest as never, ...(kids as never[]))
  }
  hosted.elements = { Box: wrap(Box), Text: wrap(Text) }
  hosted.rows = props.rows
  hosted.setState = () => $.ui.invalidate('ui.render')
  ticking ??= $.clock.every(REDRAW_MS, () => tick?.())
  return Sprite(props, hosted as never)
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
    if (!textOnly) $.ui.log(`super-sonnet: the animated sprite could not load (${e.reason}); drawing Clawd in text`)
    textOnly = true
    return next(e)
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

    const props = {
      level: now,
      label,
      ink: INK[now],
      rows,
      cols: COLS,
      center: CENTER,
      isWorking: e.props.isWorking,
    }

    if (await drawsText($)) {
      return (
        <Box width={0} height={1}>
          <Box position="absolute" anchor="above" left={-(STAND + CENTER)} mono width={COLS} height={rows}>
            {hostedSprite(e, $, props)}
          </Box>
        </Box>
      )
    }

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
