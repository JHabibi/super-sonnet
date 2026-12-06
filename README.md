<p align="center">
  <img src="media/banner.svg" alt="Super Sonnet: a Claude Code mod" width="100%" />
</p>

<p align="center">
  <img src="media/demo.gif" alt="Picking High, Extra and Max in the effort menu, and Clawd transforming each time" width="720" />
</p>

## ⚡ Try it now

Paste this into your prompt on the desktop app for Claude Code:

```
Install this mod for me by running:
"$CLAUDE_CODE_EXECPATH" plugin install super-sonnet --marketplace JHabibi/super-sonnet
```

<details>
<summary>Prefer a terminal?</summary>

```bash
claude plugin install super-sonnet --marketplace JHabibi/super-sonnet
```

</details>

## 🔥 Evolutions

<p align="center">
  <img src="media/evolutions.gif" alt="Clawd's five forms side by side: Low, Medium, High, Extra and Max" width="100%" />
</p>

## 🟥 Kaioken and subagent buds

<p align="center">
  <img src="media/buds.gif" alt="Little Clawds budding off the big one for each subagent, working on laptops, then running home and leaping back in; the big Clawd turns red when UltraCode is on" width="100%" />
</p>

- **Kaioken for UltraCode.** Turn UltraCode on (`/effort ultracode`, the effort slider's toggle, or the `ultracode` setting) and Clawd goes red at any effort level: crimson aura, a beam, cracks in the ground. Typing the word "ultracode" in a prompt holds the form for that turn and its workflow. Switching UltraCode off brings back the form for your effort level.
- **A bud for every subagent.** When a subagent starts, or a resumed one picks up again, a plain little Clawd pops out of the big one's arm in a puff of smoke, flips off to his left and opens a laptop. When its run ends it packs up, runs home and leaps back in, and Clawd gulps it down with a flash and a burst of sparks in his form's colour. Six fit on screen; a count shows the rest. The smoke puff and the burst are [pixelfx](https://github.com/patch-gg/pixelfx) effects, drawn in the same boxes as the rest of the sprite.

## 🧠 Good to know

- **Desktop app only.** Clawd, his forms and the transitions draw in the Claude desktop app's Code tab. A terminal session shows just the effort's name, in colour.
- **See-through aura.** It floats over the last lines of the conversation.
- **Polite.** The animation pauses when the window isn't focused, and holds still if you have reduced motion on.
- **Tweakable.** Size and position are constants at the top of `hooks/sprite.ts` and `hooks/register.tsx`.

## 🛠 Hacking on it

```
claude plugin validate .
claude plugin test .
```

| File | What it does |
| --- | --- |
| `hooks/register.tsx` | Reads the effort level and UltraCode, follows subagents, and places Clawd beside the prompt |
| `hooks/sprite.ts` | Draws Clawd, the hair, the aura, the sparks and the lightning |
| `hooks/buds.ts` | The little Clawds that bud off for subagents |
| `hooks/fx.ts` | Plays pixelfx effects and turns their pixels into boxes |
| `hooks/clawd-frames.ts` | Clawd's animation frames |
| `vendor/pixelfx/` | [pixelfx](https://github.com/patch-gg/pixelfx), a pixel art effects library, copied in (see its README) |

## 📜 Credits and licence

The code is MIT licensed (see [`LICENSE`](LICENSE)).

Clawd and his animation frames are Anthropic's artwork, taken from the Claude desktop app, and are not covered by that licence. This is an unofficial fan mod, not affiliated with or endorsed by Anthropic. `vendor/pixelfx` is Patch's pixelfx, under its own MIT licence and notices (`vendor/pixelfx/LICENSE`, `vendor/pixelfx/NOTICE.md`). The Super Saiyan look is a homage to Dragon Ball, which belongs to its own rights holders.

<p align="center">
  <img src="media/try-it.png" alt="Try it now: github.com/JHabibi/super-sonnet" width="720" />
</p>
