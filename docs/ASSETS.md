# Required GIF icon assets

| Required file | Contents | Loop | Used for |
|------|----------|------|----------|
| `x.gif` | Still X mark; no animation | infinite | X cell, title |
| `o.gif` | Still O mark; no animation | infinite | O cell, title |
| `x-win.gif` | Still X mark; no animation | infinite | winning X cell |
| `o-win.gif` | Still O mark; no animation | infinite | winning O cell |
| `x.png`, `o.png` | static final frame | - | `prefers-reduced-motion` fallback |

The generated assets live in `public/icons/`. Regenerate them with:

```powershell
python -m pip install pillow
python scripts\make-icons.py
```

The generator creates square, 128x128 icons with an opaque `--bone` background. GIFs have a single still frame with an infinite-loop marker, so they meet the required GIF filenames without blinking or distracting motion. All files remain under 80KB. Custom icons must keep the required names and be square, at least 96px. `npm run check:design` validates that all required assets exist and meet the file-size limit.

The PNG files are required as static reduced-motion fallbacks. A favicon at `src/app/icon.png` is not part of the acceptance contract.
