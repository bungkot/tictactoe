# Tic-Tac-Toe

A two-player game of Tic-Tac-Toe built with Next.js, React 19, strict TypeScript, Tailwind CSS v4, and shadcn/ui conventions. X and O take turns on a 3x3 board; the game shows a winner or draw, and **New Game** resets it.

The New Game control is a local, token-styled native button following shadcn's source-component approach. It avoids adding Base UI and styling helper packages, which would violate this project's runtime dependency allowlist.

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

The verification pipeline checks the human-owned test lock and design rules, runs ESLint and unit tests, builds the app, and runs desktop Playwright tests. End-to-end tests start the local development server automatically.

After deployment, run the same browser tests against the live site:

```powershell
$env:BASE_URL = '<production-url>'
npx playwright test --project=desktop
```

Tests and `.harness/tests.lock` are human-owned. Review changes before explicitly running `npm run lock:tests`; do not update the lock just to make a failing check pass.

## Project guidance

- [Acceptance criteria](docs/ACCEPTANCE.md)
- [Design direction](docs/DESIGN.md)
- [Required icon assets](docs/ASSETS.md)
- [UI anti-slop rules](docs/UI-ANTI-SLOP.md)
- [Copilot harness](docs/HARNESS.md)
- [Contributor and agent instructions](AGENTS.md)
