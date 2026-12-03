# Required GIF icon assets

| Required file | Contents | Loop | Used for |
|------|----------|------|----------|
| `bot.gif` | Still Bot icon; no animation | infinite | Player X cell |
| `human.gif` | Still Human icon; no animation | infinite | Player O cell |
| `bot-win.gif` | Still Bot icon; no animation | infinite | winning X cell |
| `human-win.gif` | Still Human icon; no animation | infinite | winning O cell |
| `bot.png`, `human.png` | static final frame | - | `prefers-reduced-motion` fallback |
| `x.gif`, `o.gif`, `x-win.gif`, `o-win.gif`, `x.png`, `o.png` | Legacy X/O marks | infinite / static | Retained for the original icon contract |

The generated assets live in `public/icons/`. Regenerate them with:

```powershell
python -m pip install pillow
python scripts\make-icons.py
```

The generator creates square, 128x128 icons with an opaque `--bone` background and token-matched neon marks. The Human mark is a filled, generic head-and-shoulders profile. Bot and Human GIFs have a single still frame with an infinite-loop marker, so they never blink or move. All GIFs remain under 80KB. Custom icons must keep the required names and be square, at least 96px. `npm run check:design` validates that all required assets exist and meet the file-size limit.

The PNG files are required as static reduced-motion fallbacks. A favicon at `src/app/icon.png` is not part of the acceptance contract.
