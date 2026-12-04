import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Level } from '../types'

const LEVELS: readonly Level[] = ['low', 'medium', 'high', 'xhigh', 'max', 'ultra']
const LABEL: Record<Level, string> = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', xhigh: 'EXTRA', max: 'MAX', ultra: 'ULTRA' }
const INK: Record<Level, string> = {
  low: '#8c8c8c',
  medium: '#e9cf7a',
  high: '#ffc81a',
  xhigh: '#ffc81a',
  max: '#39beff',
  ultra: '#ff3355',
}

// The sprite's box, in character cells; which of its columns Clawd stands
// on; and how far left of the message box's right edge that is.
const COLS = 23
const ROWS = 12
const CENTER = 12.5
const STAND = 12

const level = atom({ plugin: 'super-sonnet', key: 'level' } as const, 'low' as Level)
// True while a workflow runs: ultracode is xhigh effort with dynamic
// workflows, and a running workflow is the part a mod can see.
const kioken = atom({ plugin: 'super-sonnet', key: 'kioken' } as const, false)
const WORKFLOW_GRACE = 45_000 // ms Kioken holds after a workflow's last sign of life
let running = 0
let lastWorkflowAt = -Infinity

async function syncKioken($: EngineInterface): Promise<void> {
  const on = running > 0 || (await $.clock.now()) - lastWorkflowAt < WORKFLOW_GRACE
  if ((await read($, kioken)) !== on) await update($, kioken, () => on)
}

function asLevel(v: unknown): Level | undefined {
  // An effort that names ultracode itself, should the app ever send one.
  if (v === 'ultracode') return 'ultra'
  return typeof v === 'string' && (LEVELS as readonly string[]).includes(v) ? (v as Level) : undefined
}

// The form to draw: Kioken when ultracode is named, or while a workflow runs
// at Extra or above.
function formOf(now: Level, isKioken: boolean): Level {
  return isKioken && (now === 'xhigh' || now === 'max') ? 'ultra' : now
}

// The effort the app's picker last named, so only a change of it counts: a
// turn's own effort is the truth once one has run.
let lastPicked: Level | undefined
let hasPicked = false
let watch: { cancel: () => void } | undefined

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
    watch = $.clock.every(700, () => {
      void sync($).catch(() => {})
      void syncKioken($).catch(() => {})
    })
    // The pane an earlier version of this mod opened.
    void $.ui.close({ id: 'super-saiyan' }).catch(() => {})

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await sync($).catch(() => {})

    return next(e)
  })

  on('tool.call', { tool: 'Workflow' }, async ($, e, next) => {
    running += 1
    await syncKioken($).catch(() => {})
    try {
      return await next(e)
    } finally {
      running -= 1
      lastWorkflowAt = await $.clock.now()
    }
  }).catch(($, e, next) => next(e))

  on('agent.spawn', async ($, e, next) => {
    if (e.workflow) {
      lastWorkflowAt = await $.clock.now()
      await syncKioken($).catch(() => {})
    }

    return next(e)
  }).catch(($, e, next) => next(e))

  // Each request of the main conversation carries the effort it was sent with.
  on('turn.step', async function* ($, e, next) {
    const sent = e.agentId ? undefined : asLevel(e.effort)
    const had = await read($, level)
    // Ultracode's requests go out as xhigh: that does not end it.
    if (sent && had !== sent && !(had === 'ultra' && sent === 'xhigh')) await update($, level, () => sent)

    return yield* next(e)
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const now = formOf(await read($, level), await read($, kioken))
    const label = LABEL[now]

    if (e.surface !== 'desktop') {
      // A terminal has no room for the sprite: the effort's name, in its color.
      const { Text } = $.ui.resolve(e)

      return e.props.maxColumns < label.length ? next(e) : <Text color={INK[now]}>{label}</Text>
    }

    const rows = Math.min(ROWS, e.props.floatRows)
    if (rows < 3) return next(e)
    const { Box, Client } = $.ui.resolve(e)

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
