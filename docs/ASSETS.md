# Required GIF icon assets

| Required file | Contents | Loop | Used for |
|------|----------|------|----------|
| `x.gif` | X draws itself, bounces, and settles | infinite | X cell, title |
| `o.gif` | O draws itself, bounces, and settles | infinite | O cell, title |
| `x-win.gif` | X jumps and wiggles | infinite | winning X cell |
| `o-win.gif` | O jumps and wiggles | infinite | winning O cell |
| `x.png`, `o.png` | static final frame | - | `prefers-reduced-motion` fallback |

These are target asset requirements, not a claim that the files currently exist. The current workspace has no `public/icons/` directory or `scripts/make-icons.py`.

When the application is implemented, generate or supply square, 128x128 icons with an opaque `--bone` background. Each GIF must be under 80KB and loop infinitely. To use custom icons, keep the required names and a square size of at least 96px. `npm run check:design` should validate the assets once that project script exists.

The PNG files are required as static reduced-motion fallbacks. A favicon at `src/app/icon.png` is not part of the acceptance contract.
