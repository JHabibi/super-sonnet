<p align="center">
  <img src="media/banner.svg" alt="Super Sonnet: a Claude Code mod" width="100%" />
</p>

<h3 align="center">Clawd goes Super Saiyan as you raise the effort level.</h3>

<p align="center">
  <img alt="Claude Code mod" src="https://img.shields.io/badge/Claude%20Code-mod-d97757?style=for-the-badge" />
  <img alt="Power level: over 9000" src="https://img.shields.io/badge/power%20level-over%209000-ffc81a?style=for-the-badge" />
  <img alt="Licence: MIT" src="https://img.shields.io/badge/licence-MIT-39beff?style=for-the-badge" />
</p>

<p align="center">
  <img src="media/demo.gif" alt="Picking High, Extra and Max in the effort menu, and Clawd transforming each time" width="720" />
</p>

## ⚡ Try it now

Open **Claude Code in the Claude desktop app**, and paste this into any chat:

```
Install this mod for me by running:
"$CLAUDE_CODE_EXECPATH" plugin install super-sonnet --marketplace JHabibi/super-sonnet
```

Claude runs the install for you. Start a new session and Clawd is standing on your message box.

<details>
<summary>Prefer a terminal?</summary>

```bash
claude plugin install super-sonnet --marketplace JHabibi/super-sonnet
```

</details>

> [!NOTE]
> Clawd lives in the **desktop app**. Typing `/plugin install` into a desktop chat only opens the plugin settings; it doesn't install anything. A Claude Code session in a terminal shows just the effort's name, in colour.

## 🔥 The five forms

Clawd follows the effort level you have **selected**, before you even send a message, and fades smoothly from one form to the next.

<table>
  <tr>
    <td align="center"><img src="media/low.gif" width="150" alt="Low" /></td>
    <td align="center"><img src="media/medium.gif" width="150" alt="Medium" /></td>
    <td align="center"><img src="media/high.gif" width="150" alt="High" /></td>
    <td align="center"><img src="media/extra.gif" width="150" alt="Extra" /></td>
    <td align="center"><img src="media/max.gif" width="150" alt="Max" /></td>
  </tr>
  <tr>
    <td align="center"><b>LOW</b><br /><sub>Having a nap.<br />Just regular Clawd.</sub></td>
    <td align="center"><b>MEDIUM</b><br /><sub>A faint yellow glow<br />and twinkling energy.</sub></td>
    <td align="center"><b>HIGH</b><br /><sub>Gold hair.<br />The famous yellow aura.</sub></td>
    <td align="center"><b>EXTRA</b><br /><sub>The aura, plus crackling<br />blue lightning.</sub></td>
    <td align="center"><b>MAX</b><br /><sub>Blue hair, blue aura,<br />way too much energy.</sub></td>
  </tr>
</table>

## 🦀 It's the real Clawd

The sprite is built from Clawd's own animation frames, so between power-ups he still does his usual things: opening his laptop, stretching, scuttling sideways, falling asleep.

<p align="center">
  <img src="media/levels.png" alt="All five forms side by side on the prompt bar" width="100%" />
</p>

## 🧠 Good to know

- **Desktop app only.** Clawd, his forms and the transitions draw in the Claude desktop app's Code tab. A terminal session shows just the effort's name, in colour.
- **See-through aura.** It floats over the last lines of the conversation.
- **Polite.** The animation pauses when the window isn't focused, and holds still if you have reduced motion on.
- **Max is a guess.** The app has no setting for Max, so the mod infers it. On a fresh load Clawd may only turn blue once you re-select Max or send a message.
- **Tweakable.** Size and position are constants at the top of `hooks/sprite.ts` and `hooks/register.tsx`.

## 🛠 Hacking on it

```
claude plugin validate .
claude plugin test .
```

| File | What it does |
| --- | --- |
| `hooks/register.tsx` | Reads the effort level and places Clawd beside the prompt |
| `hooks/sprite.ts` | Draws Clawd, the hair, the aura, the sparks and the lightning |
| `hooks/clawd-frames.ts` | Clawd's animation frames |

## 📜 Credits and licence

The code is MIT licensed (see [`LICENSE`](LICENSE)).

Clawd and his animation frames are Anthropic's artwork, taken from the Claude desktop app, and are not covered by that licence. This is an unofficial fan mod, not affiliated with or endorsed by Anthropic. The Super Saiyan look is a homage to Dragon Ball, which belongs to its own rights holders.

<p align="center">
  <img src="media/try-it.png" alt="Try it now: github.com/JHabibi/super-sonnet" width="720" />
</p>
