import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Level } from '../types'
import { type BudTimes, moreOf, scene, track } from './scene'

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

const level = atom({ plugin: 'super-sonnet', key: 'level' } as const, 'low' as Level)
const kioken = atom({ plugin: 'super-sonnet', key: 'kioken' } as const, false)
const agents = atom({ plugin: 'super-sonnet', key: 'agents' } as const, [] as string[])
const wide = atom({ plugin: 'super-sonnet', key: 'wide' } as const, false)

// ---- Kioken: shown while ultracode is on ----------------------------------
//
// Ultracode is a switch of its own, beside the effort level (Claude Code
// 2.1.284 and later). A mod sees it three ways:
// - the `ultracode` setting, which --settings, the SDK and the desktop app's
//   control set for the session;
// - the reminders the engine adds to the next request when it is switched on
//   or off (`/effort ultracode`, the effort slider's toggle): the attachments
//   `ultra_effort_enter` and `ultra_effort_exit`;
// - the word "ultracode" in a prompt, which runs that one turn as a workflow
//   (attachment `workflow_keyword_request`).
const WORKFLOW_GRACE = 45_000 // ms a keyword turn's Kioken holds after its workflow's last sign of life
let fromSetting = false // the `ultracode` setting, as last read
let fromReminder: boolean | undefined // the engine's last enter or exit reminder, newer than the setting
let keywordTurn = false // a prompt said "ultracode" and its turn is running
let keywordArmed = false // that prompt's workflows count, until the next prompt
let running = 0 // Workflow tool calls running
let lastWorkflowAt = -Infinity

async function syncKioken($: EngineInterface): Promise<void> {
  const keyword = keywordTurn || running > 0 || (await $.clock.now()) - lastWorkflowAt < WORKFLOW_GRACE
  const on = (fromReminder ?? fromSetting) || (keywordArmed && keyword)
  if ((await read($, kioken)) !== on) await update($, kioken, () => on)
}
async function readUltracode($: EngineInterface): Promise<void> {
  const layer: { ultracode?: unknown; effortLevel?: unknown } = await $.settings.read({ source: 'flag' })
  const merged = await $.settings.read({ key: 'ultracode' })
  // The SDK's `effortLevel: "ultracode"` is xhigh with ultracode on.
  const on = merged === true || layer.ultracode === true || layer.effortLevel === 'ultracode'
  if (on !== fromSetting) {
    fromSetting = on
    fromReminder = undefined // a changed setting is newer than any reminder
  }
}

// ---- subagents, for the buds ----------------------------------------------
//
// An agent is running from its `agent.spawn` (or the start of a turn in its
// loop, when a resumed subagent or a teammate picks up again) to the end of
// that turn (`turn.complete` with its id) or its report (`agent.report`).
// `$.agent.list()` is a safety net for an end no event told of.
const MAX_AGENTS = 16
// Clawd's box on the prompt bar, in cells: the sprite's width and height,
// where he stands in it, and how far left of the prompt's right edge.
const COLS = 17
const ROWS = 10
const CENTER = 9
const STAND = 12
const WIDE_COLS = 31 // the box while buds are out
// The page behind the chat, as the theme names it, and how far the band's
// row reaches past the desktop's grey plate to cover it: cells at each side,
// rows above and below.
const PAGE = 'surface-0'
const PLATE_SIDE = 1
const PLATE_REACH = 3
// Rows the pictures drop below the row, through the plate's bottom padding and
// the app's space under the band, so Clawd's feet sit on the message box. At
// 0.7 (13 px) a screenshot from the app still showed about 16 px of page
// between his feet and the box; "raised" keeps the old drop in case an app
// build clips the pictures at the band's edge.
const DROP = { 'on the bar': 1.8, raised: 0.7 } as const
const WIDE_GRACE = 7_000 // ms the box stays wide after the last agent ends, for the trip home
const STALE = 30 * 60_000 // ms after which an agent never heard from again is let go
const live = new Map<string, number>() // agent id, when it started
let lastAgentEndAt = -Infinity

async function publishAgents($: EngineInterface): Promise<void> {
  const ids = [...live.keys()].slice(0, MAX_AGENTS)
  const had = await read($, agents)
  if (had.length !== ids.length || had.some((id, i) => id !== ids[i])) await update($, agents, () => ids)
  const want = ids.length > 0 || (await $.clock.now()) - lastAgentEndAt < WIDE_GRACE
  if ((await read($, wide)) !== want) await update($, wide, () => want)
}
async function agentStarted($: EngineInterface, id: string | undefined): Promise<void> {
  if (!id || live.has(id)) return
  live.set(id, await $.clock.now())
  await publishAgents($)
}
async function agentEnded($: EngineInterface, id: string | undefined): Promise<void> {
  if (!id || !live.delete(id)) return
  lastAgentEndAt = await $.clock.now()
  await publishAgents($)
}
async function sweepAgents($: EngineInterface): Promise<void> {
  if (live.size === 0) return publishAgents($)
  const now = await $.clock.now()
  const listed = new Map((await $.agent.list()).map(a => [a.id, a.status]))
  for (const [id, at] of live) {
    const status = listed.get(id)
    // A workflow's agents are not listed: only an agent the list shows as
    // finished, or one silent for half an hour, is let go here.
    const ended = status === 'completed' || status === 'failed' || status === 'killed' || status === 'idle'
    if (ended || now - at > STALE) await agentEnded($, id)
  }
  await publishAgents($)
}

function asLevel(v: unknown): Level | undefined {
  // An effort that names ultracode means xhigh, with ultracode on.
  if (v === 'ultracode') return 'xhigh'
  return typeof v === 'string' && (LEVELS as readonly string[]).includes(v) && v !== 'ultra' ? (v as Level) : undefined
}

// The form to draw: Kioken while ultracode is on, at any effort.
function formOf(now: Level, isKioken: boolean): Level {
  return isKioken ? 'ultra' : now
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

export const register: Register = (on, options) => {
  // Where Clawd stands in the desktop app. "smooth" (the default): the
  // Pixi.js pictures in the band just above the message box, with the app's
  // grey plate painted over (below). "prompt bar": floating on the message
  // box's top edge, his auras the Pixi.js frames cut into squares (sprite.ts).
  const smooth = options.placement !== 'prompt bar'
  const drop = options.feet === 'raised' ? DROP.raised : DROP['on the bar']

  on('session.start', async ($, e, next) => {
    const fromEnv = asLevel(await $.env.get('CLAUDE_CODE_EFFORT_LEVEL')) ?? asLevel(await $.env.get('CLAUDE_EFFORT'))
    if (fromEnv) await update($, level, () => fromEnv)
    // Kioken and the buds as an earlier version of this mod left them.
    if ((await read($, level)) === 'ultra') await update($, level, () => 'xhigh' as Level)
    live.clear()
    await update($, agents, () => [] as string[])
    await sync($).catch(() => {})
    await readUltracode($).catch(() => {})
    await syncKioken($).catch(() => {})
    watch?.cancel()
    watch = $.clock.every(700, () => {
      void sync($).catch(() => {})
      void readUltracode($)
        .then(() => syncKioken($))
        .catch(() => {})
      void sweepAgents($).catch(() => {})
    })
    // The pane an earlier version of this mod opened.
    void $.ui.close({ id: 'super-saiyan' }).catch(() => {})

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await sync($).catch(() => {})
    // A new prompt without the keyword ends the last keyword turn's hold.
    keywordArmed = false
    keywordTurn = false

    return next(e)
  })

  // The engine's own word on ultracode, on the main conversation's requests.
  on('prompt.attachment', { type: 'ultra_effort_enter' }, async ($, e, next) => {
    if (!e.agentId) {
      fromReminder = true
      await syncKioken($).catch(() => {})
    }

    return next(e)
  }).catch(($, e, next) => next(e))

  on('prompt.attachment', { type: 'ultra_effort_exit' }, async ($, e, next) => {
    if (!e.agentId) {
      fromReminder = false
      await syncKioken($).catch(() => {})
    }

    return next(e)
  }).catch(($, e, next) => next(e))

  on('prompt.attachment', { type: 'workflow_keyword_request' }, async ($, e, next) => {
    if (!e.agentId) {
      keywordArmed = true
      keywordTurn = true
      await syncKioken($).catch(() => {})
    }

    return next(e)
  }).catch(($, e, next) => next(e))

  on('tool.call', { tool: 'Workflow' }, async ($, e, next) => {
    running += 1
    await syncKioken($).catch(() => {})
    try {
      return await next(e)
    } finally {
      running -= 1
      lastWorkflowAt = await $.clock.now()
      await syncKioken($).catch(() => {})
    }
  }).catch(($, e, next) => next(e))

  // A subagent starts: a bud comes out of Clawd.
  on('agent.spawn', async ($, e, next) => {
    if (e.workflow) lastWorkflowAt = await $.clock.now()
    const r = await next(e)
    await agentStarted($, r.agentId ?? e.resume?.agentId).catch(() => {})

    return r
  }).catch(($, e, next) => next(e))

  // A resumed subagent or a teammate picks up again: its bud comes back out.
  on('turn.start', async ($, e, next) => {
    if (e.agentId) await agentStarted($, e.agentId).catch(() => {})

    return next(e)
  }).catch(($, e, next) => next(e))

  // A subagent's run ends: its bud jumps back in.
  on('turn.complete', async ($, e, next) => {
    if (e.agentId) await agentEnded($, e.agentId).catch(() => {})
    else if (keywordTurn) {
      keywordTurn = false
      await syncKioken($).catch(() => {})
    }

    return next(e)
  }).catch(($, e, next) => next(e))

  on('agent.report', async ($, e, next) => {
    await agentEnded($, e.agentId).catch(() => {})

    return next(e)
  }).catch(($, e, next) => next(e))

  // Each request of the main conversation carries the effort it was sent with.
  on('turn.step', async function* ($, e, next) {
    const sent = e.agentId ? undefined : asLevel(e.effort)
    if (sent && (await read($, level)) !== sent) await update($, level, () => sent)

    return yield* next(e)
  })

  // Beside the prompt. The terminal gets the effort's name in its color. The
  // desktop app gets Clawd floating on the message box's top edge: a Box
  // floating from this cell draws nothing behind him, unlike the band above
  // the message box, which the app sets on a grey plate.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const now = formOf(await read($, level), await read($, kioken))
    const label = LABEL[now]

    if (e.surface !== 'desktop') {
      const { Text } = $.ui.resolve(e)

      return e.props.maxColumns < label.length ? next(e) : <Text color={INK[now]}>{label}</Text>
    }
    if (smooth) return next(e)

    const rows = Math.min(ROWS, e.props.floatRows)
    if (rows < 3) return next(e)
    const { Box, Client } = $.ui.resolve(e)
    // While subagents run, the box grows to Clawd's left for their buds, as far
    // as the pane allows; Clawd stays where he stands.
    const room = Math.floor(e.props.floatColumns - STAND)
    const cols = (await read($, wide)) ? Math.max(COLS, Math.min(WIDE_COLS, room)) : COLS
    const center = CENTER + (cols - COLS)
    const ids = await read($, agents)

    return (
      <Box width={0} height={1}>
        <Box position="absolute" anchor="above" left={-(STAND + center)} mono width={cols} height={rows}>
          <Client
            key="clawd"
            module="./sprite.ts"
            props={{
              level: now,
              label,
              ink: INK[now],
              rows,
              cols,
              center,
              isWorking: e.props.isWorking,
              agents: ids,
            }}
            width={cols}
            height={rows}
          />
        </Box>
      </Box>
    )
  })

  // With placement "smooth": Clawd as an animated picture above the message
  // box, its frames and pixelfx effects baked in (scene.ts), drawn again as
  // his form changes or a subagent starts or ends.
  let buds: BudTimes[] = []
  let shown: Level | undefined
  let from: Level | undefined
  let changedAt: number | undefined
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (!smooth || e.surface !== 'desktop' || e.props.hasSurvey) return next(e)
    const now = (await $.clock.now()) / 1000
    const form = formOf(await read($, level), await read($, kioken))
    if (form !== shown) {
      from = shown
      shown = form
      changedAt = from === undefined ? undefined : now
    }
    buds = track(buds, await read($, agents), now)
    const drawn = scene({
      level: form,
      isWorking: e.props.isWorking,
      now,
      buds,
      more: moreOf(buds),
      wide: (await read($, wide)) || buds.length > 0,
      label: LABEL[form],
      ink: INK[form],
      from,
      changedAt,
    })
    const { Box, Svg } = $.ui.resolve(e)
    const alt = `Clawd, ${LABEL[form].toLowerCase()} effort`

    // The desktop app wraps every mod's band row in a grey plate (padding about
    // 10 px a side, 13 px above and below) that no prop turns off yet
    // (anthropics/claude-code#99424). Habibi's workaround from that issue:
    // marginX={-1} with no width stretches the row over the plate's sides, and
    // an absolute layer reaching two rows past the top and bottom paints the
    // page's colour over the rest, so the plate is gone. An absolute layer
    // paints over what flows, so the pictures sit in absolute boxes after it,
    // and a blank picture of their size in the flow keeps the row's height.
    // This leans on behaviour the app does not promise; an update can undo it.
    const blank = `<svg xmlns="http://www.w3.org/2000/svg" width="${drawn.width}" height="${drawn.height}"/>`
    return (
      <Box marginX={-PLATE_SIDE} flexDirection="row" justifyContent="flex-end" backgroundColor={PAGE}>
        <Box position="absolute" top={-PLATE_REACH} bottom={-PLATE_REACH} left={0} right={0} backgroundColor={PAGE} />
        <Box position="relative" marginRight={PLATE_SIDE}>
          <Svg source={blank} alt={alt} width={drawn.width} height={drawn.height} />
          {drawn.layers.map((layer, i) => (
            <Box key={`layer${i}`} position="absolute" top={drop} left={0}>
              <Svg source={layer} alt=" " width={drawn.width} height={drawn.height} />
            </Box>
          ))}
        </Box>
      </Box>
    )
  })
}
