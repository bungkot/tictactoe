# Acceptance criteria and evidence

Pass if all four work on the **live site**.
The checks below describe required behavior, not existing test titles. Add tests only with human approval because the test suite and its lock are human-owned.

| # | Criterion | Required evidence |
|---|----------|-------------|
| 1 | Two players take turns on a 3x3 board (X and O labels, Bot and Human GIF icons) | Unit coverage: X starts, turns alternate, and occupied cells cannot be overwritten. Desktop and mobile e2e: both marks can be placed in order and the Bot/Human GIFs load. |
| 2 | Display a winner or a draw and record the result | Unit coverage: all eight winning lines, draw detection, result scoring, and no moves after the game ends. Desktop and mobile e2e: X and O wins show `Bot Win` and `Human Win`, while draws show `Draw!`; only the matching score increments. |
| 3 | New Game starts another round without clearing scores | Desktop and mobile e2e: after a completed game, the board is empty, the status is `Bot Turn`, all cells are enabled, scores remain, and the next round number advances. |
| 4 | Reset All clears the board and the persistent scoreboard | Desktop and mobile e2e: after a completed game and a new move, Reset All empties all cells, resets all scores and the round number, and the cleared scores remain after reload. |
| + | Scores persist in this browser | Desktop and mobile e2e: completed X wins, O wins, and draws remain visible after a page reload. Scores are local to the browser and are not synced across devices. |
| + | Winner and draw feedback is animated | Desktop and mobile e2e: wins and draws use distinct repeating animations until New Game or Reset All; all effects are disabled for reduced motion. |
| + | Scoreboard guidance and footer copy | Desktop and mobile e2e: "Good Luck!" appears to the right of the round below the scoreboard, and the slightly larger, letter-spaced italic footer is visibly separated below the action buttons. |
| + | Live site | After deployment, run `BASE_URL=<url> npx playwright test --project=desktop --project=mobile` against the live URL. In PowerShell, use `$env:BASE_URL='<url>'; npx playwright test --project=desktop --project=mobile`. |

## Out of scope (do not build)
Computer opponent, move history, undo, dark mode, sound, falling confetti, online play, extra game modes, or multiple pages. Brief CSS firework bursts around the winner status are in scope.

## UI contract
- `cell-0..8`, `status`, `new-game` (data-testid)
- Status text: `Bot Turn`, `Human Turn`, `Bot Win`, `Human Win`, or `Draw!`
- Scoreboard sub-row: `Good Luck!` appears at the right of the round number.
- Footer: `Every game starts with one move.` in modestly sized italic text with generous letter spacing and a generous vertical gap below the action buttons.
- Scoreboard: `score-x`, `score-draws`, `score-o`, `leader-x`, `leader-o`, and `round` (data-testid)
- Scoreboard labels: `Bot` (X), `Draws`, and `Human` (O)
- Button labels: `New Game` (current round only) and `Reset All` (board plus scores)
- Store only `{ version, scores: { x, draws, o } }` in versioned localStorage. Invalid or unavailable storage must be announced to the user.
- Icons: X uses `public/icons/bot.gif` / `bot-win.gif`; O uses `human.gif` / `human-win.gif`; reduced-motion fallbacks use `bot.png` and `human.png`. Bot/Human are visual labels only; no computer opponent is implemented.
