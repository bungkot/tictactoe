---
applyTo: "src/components/**,src/app/**"
---
- Follow `docs/DESIGN.md` and `docs/UI-ANTI-SLOP.md`. Run `npm run check:design` before finishing when the project script exists; otherwise report it as unavailable.
- Colors: use only `var(--...)` tokens. Hex values are allowed only in `globals.css`.
- Mark icons: use the `Mark` component (GIF plus PNG fallback). Do not use emoji or icon-library SVGs.
- Preserve `data-testid` values, status text, and the exact "New Game" text.
- Keyboard focus must be visible. Touch targets must be at least 44px. Implement `prefers-reduced-motion` using `<picture>` with static PNG fallbacks; do not assume it is already implemented.
- Non-GIF animation is prohibited except for interaction transitions of <= 150ms (hover/press).
- Do not use `useEffect` for game logic.
