# Tic-Tac-Toe

A two-player game of Tic-Tac-Toe built with Next.js, React 19, strict TypeScript, Tailwind CSS v4, and shadcn/ui conventions. X and O take turns on a 3x3 board; a local scoreboard tracks wins and draws across rounds.

The board shows a Bot icon for X and a Human icon for O as visual marks only; two people still play both turns. The title has no icons.

The New Game control is a local, token-styled native button following shadcn's source-component approach. It avoids adding Base UI and styling helper packages, which would violate this project's runtime dependency allowlist.

**New Game** starts another round while preserving the scoreboard. **Reset All** clears the current board and all stored scores. Scores persist in versioned browser storage on this device; there is no account or cross-device sync.

## Run locally

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verify

```sh
npm run verify
```

The verification pipeline checks the human-owned test lock and design rules, runs ESLint and unit tests, builds the app, and runs desktop Chrome plus Pixel 7 mobile-emulation Playwright tests. End-to-end tests start the local development server automatically.

After deployment, run the same browser tests against the live site:

```powershell
$env:BASE_URL = '<production-url>'
npx playwright test --project=desktop --project=mobile
```

Tests and `.harness/tests.lock` are human-owned. Review changes before explicitly running `npm run lock:tests`; do not update the lock just to make a failing check pass.

## Project guidance

- [Acceptance criteria](docs/ACCEPTANCE.md)
- [Design direction](docs/DESIGN.md)
- [Required icon assets](docs/ASSETS.md)
- [UI anti-slop rules](docs/UI-ANTI-SLOP.md)
- [Copilot harness](docs/HARNESS.md)
- [Contributor and agent instructions](AGENTS.md)
