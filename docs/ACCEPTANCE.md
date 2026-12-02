# Acceptance criteria and evidence

Pass if all four work on the **live site**.
The checks below describe required behavior, not existing test titles. Add tests only with human approval because the test suite and its lock are human-owned.

| # | Criterion | Required evidence |
|---|----------|-------------|
| 1 | Two players take turns on a 3x3 board (X and O labels, Bot and Human GIF icons) | Unit coverage: X starts, turns alternate, and occupied cells cannot be overwritten. Desktop and mobile e2e: both marks can be placed in order and the Bot/Human GIFs load. |
| 2 | Display a winner or a draw and record the result | Unit coverage: all eight winning lines, draw detection, result scoring, and no moves after the game ends. Desktop and mobile e2e: X (Bot) win, O (Human) win, and draw show exact status text and increment only the matching score. |
| 3 | New Game starts another round without clearing scores | Desktop and mobile e2e: after a completed game, the board is empty, the status is `Turn: X`, all cells are enabled, scores remain, and the next round number advances. |
| 4 | Reset All clears the board and the persistent scoreboard | Desktop and mobile e2e: after a completed game and a new move, Reset All empties all cells, resets all scores and the round number, and the cleared scores remain after reload. |
| + | Scores persist in this browser | Desktop and mobile e2e: completed X wins, O wins, and draws remain visible after a page reload. Scores are local to the browser and are not synced across devices. |
| + | Winner and draw feedback is animated | Desktop and mobile e2e: the winner and draw status use distinct one-shot animations; both are disabled for reduced motion. |
| + | Live site | After deployment, run `BASE_URL=<url> npx playwright test --project=desktop --project=mobile` against the live URL. In PowerShell, use `$env:BASE_URL='<url>'; npx playwright test --project=desktop --project=mobile`. |

## Out of scope (do not build)
Computer opponent, move history, undo, dark mode, sound, confetti animation, online play, extra game modes, or multiple pages.

## UI contract
- `cell-0..8`, `status`, `new-game` (data-testid)
- Status text: `Turn: X|O`, `Winner: X|O`, `Draw!`
- Scoreboard: `score-x`, `score-draws`, `score-o`, `leader-x`, `leader-o`, and `round` (data-testid)
- Scoreboard labels: `Bot` (X), `Draws`, and `Human` (O)
- Button labels: `New Game` (current round only) and `Reset All` (board plus scores)
- Store only `{ version, scores: { x, draws, o } }` in versioned localStorage. Invalid or unavailable storage must be announced to the user.
- Icons: X uses `public/icons/bot.gif` / `bot-win.gif`; O uses `human.gif` / `human-win.gif`; reduced-motion fallbacks use `bot.png` and `human.png`. Bot/Human are visual labels only; no computer opponent is implemented.
