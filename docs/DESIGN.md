# Design direction (exam MVP)

Simple, warm, and memorable. Not a template.

## Subject and task
A pencil-and-paper game. The page's job is to let people start playing within 2 seconds without reading anything.

## One memorable element
**Bot and Human sticker icons** distinguish Player X and Player O on the board. The Human mark uses a familiar filled head-and-shoulders profile. These are visual marks only; both moves are still played manually. The title is plain text with no surrounding icons. The GIFs are static so they never blink or repeat distracting motion. Accessible text and game rules continue to use X and O.
The scoreboard is the main game-progression surface: three connected columns for Bot (X), Draws, and Human (O); the leader is identified with a short label. Keep the round number visible near the current-turn status.

## Tokens
| Token | Hex | Purpose |
|-------|-----|---------|
| `--teal` | `#0f3d3e` | page background |
| `--bone` | `#f6efd9` | tile / paper (matches the GIF background) |
| `--ink` | `#17262b` | 3px borders and text on paper |
| `--x` | `#3a2fd4` | player X (ultramarine blue) |
| `--o` | `#c26a00` | player O (dark gold; contrast >= 3:1 on bone) |

Hex values are allowed only in `src/app/globals.css`. Components use `var(--token)`.

## Typography
One family: **Bricolage Grotesque**, self-hosted with `next/font/local` so builds do not depend on Google Fonts availability. The font is distributed under the SIL Open Font License in `src/app/fonts/OFL.txt`.
Title 36px/800, status 24px/700, button 18px/700. Use sentence case, never ALL CAPS.

## Layout
```
              Tic-Tac-Toe
           + Bot | Draws | Human +
                Round 1
                Turn: X
        +-----+-----+-----+
        |     |     |     |     3x3, centered column, max 448px
        +-----+-----+-----+     slightly tilted tiles (fixed, not random)
        |     |     |     |
        +-----+-----+-----+
        |     |     |     |
        +-----+-----+-----+
            ( New Game )
```
One centered column, with no enclosing card around the board. The scoreboard is a single segmented strip, not three floating cards. Keep both actions together below the board. Works from 360px and up.

## Visual language
- Tiles: 12px radius, 3px `--ink` border, hard `4px 4px 0 --ink` shadow. On press: shift 4px and remove the shadow.
- Tile tilts: `[-1.2, 0.8, -0.6, 0.9, -0.4, 1.1, -0.9, 0.5, -1]` degrees. Keep them subtle so they feel like stickers.
- X uses the Bot sticker and O uses the Human sticker. A winner uses that mark's static `-win` GIF variant and a `--bone` ring with a 4px gap.
- Scoreboard: use one 3-column panel, large color-tokenized totals, and a concise "Leading" / "Tied" indicator. Do not add badges, streaks, or unrelated rewards.
- Actions: "New Game" starts the next round and preserves totals; "Reset All" clears the board and persistent totals.
- Keep results in the status text; no modal or falling confetti. A win gets two brief firework bursts around the status.

## Motion
- Bot and Human mark GIFs contain a single still frame and loop without visual changes. They never blink, bounce, or animate.
- The result status animates once: a short pop-in and two visible firework bursts for a winner, and a short horizontal wobble for a draw. Do not animate the board or repeat the effects.
- Interaction: <= 100ms transitions on hover/press. No looping or other automatic motion.
- `prefers-reduced-motion`: `<picture>` loads a static PNG instead of the GIF, and all result status and firework animations are disabled.

## Copy
Use plain English and everyday verbs. Text: title, status, scoreboard labels, "New Game", and "Reset All". No tagline.

## Accessibility (minimum requirements)
Visible keyboard focus (4px `--bone` outline), an `aria-label` on each cell, status with `role="status"`,
text contrast >= 4.5:1, graphic contrast >= 3:1, touch targets >= 44px.

## Regenerating icons
`pip install pillow && python scripts/make-icons.py` (see the docstring for specifications).
If `--bone`, `--x`, or `--o` changes, update the corresponding constants in that script.
Limits: square, >= 96px (currently 128), < 80KB per GIF, one frame, and an infinite loop marker.
