import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Level } from '../types'
import { clawdPixels, toRuns } from './text-clawd'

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

const HAIR: Partial<Record<Level, { color: string; rows: number }>> = {
  high: { color: '#ffcf1f', rows: 2 },
  xhigh: { color: '#ffcf1f', rows: 3 },
  max: { color: '#31bcff', rows: 3 },
}
const AURA: Partial<Record<Level, string>> = { xhigh: '#ff9a00', max: '#25b4ff' }

// Clawd as pixel rows for a level: spiky hair above his head, an aura beside him.
function formPixels(now: Level): string[][] {
  const body = clawdPixels().map(r => ['', ...r, ''])
  const width = Math.max(...body.map(r => r.length))
  const top = body[0] ?? []
  const from = top.findIndex(c => c)
  const to = top.length - 1 - [...top].reverse().findIndex(c => c)
  const hair = HAIR[now]
  const rows: string[][] = []
  if (hair) {
    const mid = Math.round((from + to) / 2)
    const tips = [from + 1, mid, to - 1]
    for (let i = 0; i < hair.rows; i++) {
      const row = new Array<string>(width).fill('')
      if (i === hair.rows - 1) for (let x = from; x <= to; x++) row[x] = hair.color
      else if (i === hair.rows - 2) for (const t of tips) { row[t] = hair.color; if (t === mid) row[t - 1] = row[t + 1] = hair.color }
      else row[mid] = hair.color
      rows.push(row)
    }
  }
  const aura = AURA[now]
  for (const r of body) {
    const row = [...r]
    if (aura) {
      const a = row.findIndex(c => c)
      const b = row.length - 1 - [...row].reverse().findIndex(c => c)
      if (a > 0) row[a - 1] = aura
      if (b >= 0 && b < row.length - 1) row[b + 1] = aura
    }
    rows.push(row)
  }
  return rows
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
    const { Box, Client, Text } = $.ui.resolve(e)

    if (await drawsText($)) {
      const lines = toRuns(formPixels(now))
      const width = Math.max(label.length, ...lines.map(l => l.reduce((n, r) => n + r.text.length, 0)))
      const height = lines.length + 1
      if (height > e.props.floatRows) return <Text color={INK[now]}>{label}</Text>
      return (
        <Box width={0} height={1}>
          <Box position="absolute" anchor="above" left={-(STAND + width / 2)} mono flexDirection="column" alignItems="center" width={width} height={height}>
            <Text color={INK[now]} bold>{label}</Text>
            {lines.map(runs => (
              <Box flexDirection="row">
                {runs.map(r => <Text color={r.color} backgroundColor={r.backgroundColor}>{r.text}</Text>)}
              </Box>
            ))}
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
