# super-sonnet: Super Saiyan Clawd

A mod for Claude Code's desktop app. Clawd stands on your chat bar and powers up as you raise the effort level.

| Effort | What Clawd does |
| --- | --- |
| Low | Stands there, and now and then plays one of his usual animations |
| Medium | A faint yellow glow with twinkling energy |
| High | Gold hair and a flickering yellow aura |
| Extra | The aura, plus crackling blue lightning |
| Max | Blue hair, a blue aura and a lot of energy |

The form follows the effort level you have selected, and fades smoothly from one to the next. The only text is the effort's name at his feet.

## Install

In a Claude Code terminal session, type:

```
/plugin install super-sonnet --marketplace JHabibi/super-sonnet
```

Answer `y` to add the marketplace, then pick a scope. Open the desktop app's Code tab and Clawd is on the message box.

## Good to know

- The sprite draws in the desktop app. A terminal shows only the effort's name, in colour.
- The aura floats over the last lines of the conversation and is partly see-through.
- The animation pauses while the window is not focused, and holds still under reduced motion.
- Max effort is picked up by inference (the app has no setting for it), so on a fresh load Clawd may only turn blue once you send a message or re-select Max.
- Size and position are constants at the top of `hooks/sprite.ts` and `hooks/register.tsx`.

## Development

```
claude plugin validate .
claude plugin test .
```

## Credits and licence

The code is under the MIT licence (see `LICENSE`).

Clawd and his animation frames (`hooks/clawd-frames.ts`) are Anthropic's artwork, taken from the Claude desktop app; they are not covered by that licence. This is an unofficial fan mod, not affiliated with or endorsed by Anthropic, and the Super Saiyan look is a homage to Dragon Ball, which belongs to its own rights holders.
