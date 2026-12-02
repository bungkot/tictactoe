---
mode: agent
description: Refine the UI: simple and creative, without AI slop
---
Use the ui-designer agent. Apply `docs/DESIGN.md`: color tokens, one font, a segmented three-part scoreboard,
tiles with 3px borders and hard shadows, fixed tilts, highlighted winning cells, and GIF icons (use the winning
version for winners). Keep each GIF to one still frame; do not blink, bounce, or animate marks. Make New Game
preserve scores and Reset All clear them. Ensure responsiveness at 360px, visible keyboard focus, and reduced-motion support.
Done when the existing `npm run check:design` and desktop e2e scripts pass. If the application or scripts are absent, report the blocker and do not scaffold a project.
