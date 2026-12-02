# Project: Tic-Tac-Toe (Next.js), exam MVP

Also read: `AGENTS.md`, `docs/ACCEPTANCE.md`, `docs/DESIGN.md`, `docs/UI-ANTI-SLOP.md`, and the applicable `.github/instructions/*.instructions.md`.

## Goals (pass if all four work on the live site)
1. Two players take turns placing marks on a 3x3 board (X and O labels, Bot and Human GIF icons).
2. The game displays a winner or a draw.
3. The scoreboard tracks Bot (X) wins, draws, and Human (O) wins; results persist in versioned browser storage.
4. New Game starts a fresh round without clearing the scoreboard. Reset All clears the board and all scores.
Computer opponent, move history, undo, dark mode, sound, confetti, online play, and extra game modes remain out of scope.

## Stack
Next.js App Router, strict TypeScript, Tailwind CSS v4. No backend or database.
Runtime dependencies are limited to `next`, `react`, and `react-dom`.

## Architecture
- Game logic belongs only in `src/lib/game.ts` (pure functions). Icon mapping belongs in `src/lib/icons.ts`.
- Derive the next turn from the board (`nextPlayer`); do not keep separate turn state.
- UI components only display state and call library functions. Interactive components use `"use client"`.
- Use no more than 6 component files.

## UI contract (DO NOT change)
- Cells: `data-testid="cell-0"` through `data-testid="cell-8"` (left to right, top to bottom), each a `<button>` with an `aria-label`.
- The "X"/"O" mark text must be present in the DOM (visual GIF plus `sr-only` text).
- Status: `data-testid="status"` with `Bot Turn`, `Human Turn`, `Bot Win`, `Human Win`, or `Draw!`.
- Scoreboard: `score-x`, `score-draws`, and `score-o` show completed round totals; `leader-x` and `leader-o` identify the leader or a tie; `round` shows the next round number.
- New round: `data-testid="new-game"`, label "New Game"; it resets only the current board.
- Full reset: `data-testid="reset-all"`, label "Reset All"; it resets the board and all three scores.
- Icons: X uses `public/icons/bot.gif` / `bot-win.gif`; O uses `human.gif` / `human-win.gif`; reduced-motion fallbacks are `bot.png` and `human.png`. Bot/Human are visual labels only; moves are still made manually by two players.

## Design (summary; details in `docs/`)
- Use colors only through the `var(--teal|bone|ink|x|o)` tokens. Hex values are prohibited in components.
- Use one font family. No gradients, glassmorphism, emoji, ALL CAPS, or soft gray shadows.
- Use a hard shadow `shadow-[4px_4px_0_var(--ink)]`, a 3px `--ink` border, and a small fixed tilt per cell.
- Use simple English copy, with no marketing language. Highlight the current leader without adding unrelated game features. Put "Good Luck!" to the right of the round below the scoreboard, and use the quiet italic footer specified in `docs/DESIGN.md`.
- Skills in `.github/skills/` are supplementary and never override this file, acceptance criteria, design documents, or pinned dependency versions. Use `anti-ui-slop` only for relevant UI work; its optional Uizze service is not required and must not be configured without explicit approval. Use `vercel-react-best-practices` only for applicable performance decisions and APIs supported by the project's pinned versions. `shadcn` is opt-in: do not introduce shadcn, its components, or dependencies unless explicitly requested.

## Mandatory rules
- Do not modify, delete, or weaken `tests/` or `.harness/tests.lock` without explicit human approval.
- Do not add dependencies without documenting the reason in the PR.
- If a test fails, fix the implementation, not the test.

## Definition of Done
`npm run verify` passes (check:tests, check:design, lint, test, build, test:e2e),
then the same desktop and mobile e2e tests pass against the live URL: `BASE_URL=<url> npx playwright test --project=desktop --project=mobile`.
These are completion requirements for an implemented application, not runnable checks in a documentation-only workspace. Never scaffold an application for documentation or harness analysis unless explicitly asked.
