# Required GIF icon assets

| Required file | Contents | Loop | Used for |
|------|----------|------|----------|
| `x.gif` | X draws itself, bounces, and settles | infinite | X cell, title |
| `o.gif` | O draws itself, bounces, and settles | infinite | O cell, title |
| `x-win.gif` | X jumps and wiggles | infinite | winning X cell |
| `o-win.gif` | O jumps and wiggles | infinite | winning O cell |
| `x.png`, `o.png` | static final frame | - | `prefers-reduced-motion` fallback |

The generated assets live in `public/icons/`. Regenerate them with:

```powershell
python -m pip install pillow
python scripts\make-icons.py
```

The generator creates square, 128x128 icons with an opaque `--bone` background. Each GIF is under 80KB and loops infinitely. Custom icons must keep the required names and be square, at least 96px, and under 80KB per GIF. `npm run check:design` validates that all required assets exist and meet the file-size limit.

The favicon at `src/app/icon.png` is not part of the acceptance contract.
