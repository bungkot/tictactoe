# Anti-AI-slop: UI rules for the MVP

"Slop" means the generic look found on nearly every AI-generated page. We want the opposite:
simple, opinionated, and fit for the exam. Many of these rules are enforced automatically by
`npm run check:design` when that project script exists. The current workspace has no application package manifest or check script, so these checks are requirements, not currently executable gates.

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

## Recommended
- One creative moment (GIF stickers). Keep everything else still.
- Let visual structure communicate information: tile borders = cell boundaries, ring = winning cell.
- Use specific copy: "Turn: X", not "It's your move!".
- Make it functional first, then polish. Remove one decorative element before finishing.

## Review checklist (check every item)
- [ ] Playable without reading instructions
- [ ] Only one creative moment: the X/O GIFs
- [ ] Colors use tokens only; contrast requirements are met
- [ ] One font; no ALL CAPS
- [ ] No gradients, blur, emoji, or soft gray shadows
- [ ] At 360px: the board fits without horizontal scrolling
- [ ] Tab reaches cells and button with visible focus; Enter/Space places a mark
- [ ] Reduced motion replaces GIFs with PNGs
- [ ] `npm run check:design` passes when the application scaffold and script are present
- [ ] Would removing one decorative element still leave a complete design? If yes, remove it.

## How to prompt Copilot (examples)
Poor: "make a modern and beautiful UI".
Good: "Use the ui-designer agent. Follow docs/DESIGN.md. Use tiles with 3px --ink borders, hard shadows, and icons
through the Mark component. Do not add elements beyond the title, status, board, and New Game. Run
check:design and e2e."
