# Anti-AI-slop: UI rules for the MVP

"Slop" means the generic look found on nearly every AI-generated page. We want the opposite:
simple, opinionated, and fit for the exam. Many of these rules are enforced automatically by
`npm run check:design`.

## Prohibited (intended automated checks)
| Prohibited | Why | Planned check |
|------------|-----|---------------|
| Decorative gradients (CSS or Tailwind) | Most common sign of an AI-generated page | yes |
| Glassmorphism (`backdrop-blur`) | Generic trend | yes |
| Emoji in code or used as icons | Our icons are GIFs | yes |
| Soft gray `shadow-md/lg/xl` shadows | Makes every card look the same | yes |
| `animate-pulse/bounce/ping/spin` | Decorative motion | yes |
| ALL CAPS text, `tracking-widest` | Template-like labels | yes |
| Hex colors in components | Colors must use tokens | yes |
| Marketing copy: "Welcome", "Elevate", "Seamless", "Unlock"... | Not useful to players | yes |
| `<img>` without `alt` | Accessibility | yes |
| More than 1 font, more than 6 component files, or runtime dependencies beyond `next`, `react`, and `react-dom` | MVP scope | yes |

## Prohibited (visual checklist)
- Identical cards everywhere with the same radius and shadow.
- A one-word accent in the title (one word colored or italicized).
- Tiny labels above every section, pointless dividers, or 01/02/03 numbering without a real sequence.
- A hero with a giant number, statistics, and a gradient.
- A cream + serif + terracotta or black + neon-green palette: defaults, not deliberate choices.
- Decoration that does not help people play.
- Extra badges, streaks, or reward systems beyond the scoreboard and leader indicator.

## Recommended
- One visual motif (Bot and Human sticker icons, with a familiar filled Human profile). The GIFs are still images; keep everything else still except for win fireworks and draw wobble that repeat until New Game or Reset All.
- Keep the requested scoreboard in one segmented strip, with a clear leader and no reward clutter.
- Use midnight surfaces with cyan Bot accents and magenta Human accents; keep neon glows token-colored and restrained.
- Keep "Good Luck!" to the right of the round below the scoreboard, with a quiet, letter-spaced italic footer set well below the action buttons.
- Let visual structure communicate information: tile borders = cell boundaries, ring = winning cell.
- Use specific copy: "Bot Turn" or "Human Turn", not "It's your move!".
- Make it functional first, then polish. Remove one decorative element before finishing.

## Review checklist (check every item)
- [ ] Playable without reading instructions
- [ ] One quiet visual motif: the static Bot/Human GIF stickers
- [ ] "Good Luck!" is right aligned under the scoreboard, with the quiet, letter-spaced italic footer well below the action buttons
- [ ] Scoreboard is a single segmented strip; no unrelated badges or reward systems
- [ ] Colors use tokens only; contrast requirements are met
- [ ] Midnight, cyan, and magenta palette uses restrained glows without gradients or glass
- [ ] One font; no ALL CAPS
- [ ] No gradients, blur, emoji, or soft gray shadows
- [ ] At 360px: the board fits without horizontal scrolling
- [ ] Tab reaches cells and button with visible focus; Enter/Space places a mark
- [ ] Reduced motion replaces GIFs with PNGs
- [ ] Winner fireworks and distinct draw wobble repeat only until New Game or Reset All; both are disabled for reduced motion
- [ ] `npm run check:design` passes when the application scaffold and script are present
- [ ] Would removing one decorative element still leave a complete design? If yes, remove it.

## How to prompt Copilot (examples)
Poor: "make a modern and beautiful UI".
Good: "Use the ui-designer agent. Follow docs/DESIGN.md. Use tiles with 3px --ink borders, hard shadows, static
GIF icons through Mark, and the requested three-part scoreboard. Keep New Game and Reset All distinct. Do not add
unrelated rewards or pages. Run check:design and e2e."
