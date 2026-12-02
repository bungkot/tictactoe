# Tic-Tac-Toe

A planned two-player Tic-Tac-Toe submission for the [React / Next.js coding challenge](https://tremendous-tiger-a4a.notion.site/Test-1-Tic-Tac-Toe-React-App-22200bbdfc3b80d089deee909ae597e4).

> **Submission status: Not ready.** This workspace currently contains the challenge specification and GitHub Copilot harness, but no runnable application, public repository URL, or deployed site. The details below describe the intended submission, not a finished implementation.

## The game

The goal is a focused, local two-player game: X and O take turns on a 3×3 board, the game announces a win or draw, and **New Game** resets the board. The challenge is complete only when these three behaviors work on the deployed public site.

The project specification calls for:

- Next.js App Router, strict TypeScript, and Tailwind CSS v4.
- No backend; runtime dependencies limited to `next`, `react`, and `react-dom`.
- X/O GIF marks with static PNG alternatives for reduced-motion preferences.
- A compact, accessible interface with keyboard support and visible status updates.

Scores, a computer opponent, move history, and other features are outside this submission's required scope.

## Submission checklist

Submit through the [challenge form](https://apply.capm.us), selecting **Tic-Tac-Toe**:

- **Live app URL — required:** use the public Vercel production URL, not a preview deployment.
- **GitHub repository URL — required:** the repository must be public.
- **Screenshots — required:** upload screenshots of the running game in the form.
- **Demo video — optional:** provide a public or unlisted recording link or upload a screen recording.
- **Reviewer notes — optional:** include relevant context for the reviewer.

| Submission item | Current status |
|-----------------|----------------|
| Public production URL | Not deployed |
| Public GitHub repository | Not available |
| Screenshots | Not available |
| Demo video | Optional |
| Reviewer notes | Optional |

## Verification target

The project harness defines `npm run verify` for local checks. After deployment, run the desktop end-to-end tests against the public URL:

```sh
BASE_URL=<production-url> npx playwright test --project=desktop
```

In PowerShell:

```powershell
$env:BASE_URL = '<production-url>'
npx playwright test --project=desktop
```

These commands cannot run yet because the application, package manifest, test suite, and scripts have not been added. Do not treat unavailable checks as passing.

## Project guidance

- [Acceptance criteria](docs/ACCEPTANCE.md)
- [Design direction](docs/DESIGN.md)
- [UI anti-slop rules](docs/UI-ANTI-SLOP.md)
- [Copilot harness and current workspace status](docs/HARNESS.md)
- [Contributor and agent instructions](AGENTS.md)

Tests and `.harness/tests.lock` are human-owned. Do not create or change them without explicit human approval.
