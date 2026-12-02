# Acceptance criteria and evidence

Pass if all three work on the **live site**.
The checks below describe required behavior, not existing test titles. Add tests only with human approval because the test suite and its lock are human-owned.

| # | Criterion | Required evidence |
|---|----------|-------------|
| 1 | Two players take turns on a 3x3 board (X and O, GIF icons) | Unit coverage: X starts, turns alternate, and occupied cells cannot be overwritten. Desktop e2e: both marks can be placed in order and the required GIFs load. |
| 2 | Display a winner or a draw | Unit coverage: all eight winning lines, draw detection, and no moves after the game ends. Desktop e2e: winner and draw states show the exact status text. |
| 3 | The New Game button restarts the game | Desktop e2e: after a game, the board is empty, the status is `Turn: X`, and all cells are enabled. |
| + | Live site | After deployment, run `BASE_URL=<url> npx playwright test --project=desktop` against the live URL. In PowerShell, use `$env:BASE_URL='<url>'; npx playwright test --project=desktop`. |

## Out of scope (do not build)
Scores, computer opponent, move history, undo, dark mode, sound, confetti animation, multiple pages.

## UI contract
- `cell-0..8`, `status`, `new-game` (data-testid)
- Status text: `Turn: X|O`, `Winner: X|O`, `Draw!`
- Button label: `New Game`
- Icons: `public/icons/x.gif`, `o.gif`, `x-win.gif`, `o-win.gif` (+ `x.png`, `o.png`)
