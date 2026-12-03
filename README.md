# Tic-Tac-Toe

A two-player Tic-Tac-Toe game built with Next.js 16, React 19, strict TypeScript, and Tailwind CSS v4. Players take turns on a 3x3 board: X is labeled Bot and O is labeled Human, but both players make moves manually. Wins and draws are kept in versioned browser storage on the current device.

## What to expect

- The game announces whose turn it is, a win, or a draw.
- **New Game** clears the board and starts the next round without clearing scores.
- **Reset All** clears the board and all scores.
- Scores are not synced across browsers or devices. There is no computer opponent.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verify

Run the full local quality gate:

```sh
npm run verify
```

This runs, in order:

1. `check:tests` — confirms the human-owned test files still match their lock.
2. `check:design` — checks design rules, project constraints, and required icon assets.
3. `lint` — runs ESLint.
4. `test` — runs the Vitest unit tests.
5. `build` — compiles the production app and checks TypeScript.
6. `test:e2e` — runs Playwright desktop and mobile browser tests.

The test suite and `.harness/tests.lock` are human-owned. Do not edit them or update the lock without explicit human approval.

## Reviewer guide

- Start with the [acceptance criteria](docs/ACCEPTANCE.md) for required behavior and test evidence.
- Check the [design direction](docs/DESIGN.md) and [UI anti-slop rules](docs/UI-ANTI-SLOP.md) for visual and accessibility requirements.
- See [required icon assets](docs/ASSETS.md) for icon and reduced-motion fallbacks.
- See [project and contributor instructions](AGENTS.md) and the [verification harness](docs/HARNESS.md) for scope, guardrails, and CI details.

## Verify a deployment

After deployment, run the desktop and mobile Playwright projects against the live URL. In PowerShell:

```powershell
$env:BASE_URL = '<production-url>'
npx playwright test --project=desktop --project=mobile
```

The live URL is a deployment prerequisite; local verification does not replace this release check.
