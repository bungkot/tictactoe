# Design direction (exam MVP)

Cyberpunk neon, focused, and readable. Not a template.

## Subject and task
A pencil-and-paper game. The page's job is to let people start playing within 2 seconds without reading anything.

## One memorable element
**Bot and Human sticker icons** distinguish Player X and Player O on the board. The Human mark uses a familiar filled head-and-shoulders profile. These are visual marks only; both moves are still played manually. The title is plain text with no surrounding icons. The GIFs are static so they never blink or repeat distracting motion. Cell mark text and game rules continue to use X and O; turn and result statuses use Bot and Human.
The scoreboard is the main game-progression surface: three connected columns for Bot (X), Draws, and Human (O); the leader is identified with a short label. Keep the round number visible near the current-turn status.

## Tokens
| Token | Hex | Purpose |
|-------|-----|---------|
| `--teal` | `#070b1f` | midnight page background |
| `--bone` | `#11172a` | raised dark tile / panel surface (matches the GIF background) |
| `--ink` | `#eaffff` | high-contrast text and hard-shadow color |
| `--x` | `#00eaff` | Bot (X), electric cyan |
| `--o` | `#ff43d1` | Human (O), neon magenta |

Hex values are allowed only in `src/app/globals.css`. Components use `var(--token)`.
Use restrained token-colored text and edge glows for the neon effect. Keep surfaces solid: no gradients or glass.

## Typography
One family: **Bricolage Grotesque**, self-hosted with `next/font/local` so builds do not depend on Google Fonts availability. The font is distributed under the SIL Open Font License in `src/app/fonts/OFL.txt`.
Title 36px/800, status 24px/700, button 18px/700. Use sentence case, never ALL CAPS.

## Layout
```
              Tic-Tac-Toe
           + Bot | Draws | Human +
                Round 1                 Good Luck!
                Bot Turn
        +-----+-----+-----+
        |     |     |     |     3x3, centered column, max 448px
        +-----+-----+-----+     slightly tilted tiles (fixed, not random)
        |     |     |     |
        +-----+-----+-----+
        |     |     |     |
        +-----+-----+-----+
            ( New Game )
        Every game starts with one move.
```
One centered column, with no enclosing card around the board. The scoreboard is a single segmented strip, not three floating cards. Keep both actions together below the board, then leave a generous vertical gap before the footer. Works from 360px and up.

## Visual language
- Tiles: 12px radius, 3px `--x` border, cyan glow, and hard `4px 4px 0 --ink` shadow. On press: shift 4px and remove the shadow.
- Tile tilts: `[-1.2, 0.8, -0.6, 0.9, -0.4, 1.1, -0.9, 0.5, -1]` degrees. Keep them subtle so they feel like stickers.
- X uses the cyan Bot sticker and O uses the magenta Human sticker. A winner uses that mark's static `-win` GIF variant and a `--x` ring with a 4px gap.
- Scoreboard: use one dark 3-column panel with a cyan edge glow, large color-tokenized totals, and a concise "Leading" / "Tied" indicator. Do not add badges, streaks, or unrelated rewards.
- Put "Good Luck!" at the right of the round number directly below the scoreboard.
- Actions: "New Game" starts the next round and preserves totals; "Reset All" clears the board and persistent totals.
- Use a cyan treatment for New Game and a magenta outline for Reset All; retain clear keyboard focus and readable contrast.
- Keep results in the status text: "Bot Win", "Human Win", or "Draw!"; no modal or falling confetti. A win gets two repeating firework bursts around the status until New Game or Reset All.

## Motion
- Bot and Human mark GIFs contain a single still frame and loop without visual changes. They never blink, bounce, or animate.
- The winner status pops in once while two firework bursts repeat until the round is reset; a draw gets a distinct wobble that repeats until the round is reset. Do not animate the board.
- Interaction: <= 100ms transitions on hover/press. Result feedback is the only looping motion.
- `prefers-reduced-motion`: `<picture>` loads a static PNG instead of the GIF, and all result status and firework animations are disabled.

## Copy
Use plain English and everyday words. Statuses: "Bot Turn", "Human Turn", "Bot Win", "Human Win", and "Draw!". Other text: title, scoreboard labels, "Good Luck!", "New Game", and "Reset All". End with the modestly sized, letter-spaced italic footer "Every game starts with one move." Avoid marketing copy.

## Accessibility (minimum requirements)
Visible keyboard focus (4px `--bone` outline), an `aria-label` on each cell, status with `role="status"`,
text contrast >= 4.5:1, graphic contrast >= 3:1, touch targets >= 44px.

## Regenerating icons
`pip install pillow && python scripts/make-icons.py` (see the docstring for specifications).
If `--bone`, `--x`, or `--o` changes, update the corresponding constants in that script.
Limits: square, >= 96px (currently 128), < 80KB per GIF, one frame, and an infinite loop marker.
