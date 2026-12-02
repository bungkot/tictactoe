# GitHub Copilot Harness

This harness records both project requirements and executable checks. Instructions and workflow configuration do not prove that an unavailable check has passed.

## Current workspace status

| Area | Present | Status |
|------|---------|--------|
| Project rules and design/acceptance docs | `AGENTS.md`, `.github/copilot-instructions.md`, `docs/*.md` | Available |
| Copilot instructions, agents, and prompts | `.github/instructions/`, `.github/agents/`, `.github/prompts/` | Available |
| GitHub Actions workflow | `.github/workflows/ci.yml` | Configured for the app and test suite |
| Application and package scripts | `package.json`, `src/` | Present; Next.js App Router, React 19, strict TypeScript, and Tailwind CSS v4 |
| Unit/e2e tests and test lock | `tests/`, `.harness/tests.lock` | Present; human-owned, approved for this scoreboard change, and checked by `npm run check:tests` |
| Icon assets and generator | `public/icons/`, `scripts/make-icons.py` | Present; GIF and PNG assets follow `docs/ASSETS.md` |
| Deployment target | live URL | Not provided; live verification remains a post-deployment release gate |

Do not scaffold the application solely to make documentation or harness checks runnable. Report absent prerequisites as blocked or not verifiable, never as passing.

## Harness components

1. **Context:** `AGENTS.md`, `.github/copilot-instructions.md`, and `.github/instructions/*.instructions.md`.
2. **Workflows:** `.github/prompts/00..05` for planning, logic, UI, design, review, and final verification.
3. **Agents:** `logic-engineer` for pure game logic, `ui-designer` for the bounded interface, `qa-reviewer` for read-only review, and `accessibility-runtime-tester` for read-only browser accessibility checks.
4. **Skills:** `anti-ui-slop` is supplementary for UI tasks; Vercel React guidance applies only when compatible with the project's pinned versions. The New Game control is a local, token-styled native button following shadcn's source-component approach; the generated Base UI component would add packages outside the runtime dependency allowlist. Skills never override project docs or authorize new dependencies or external services. The vendored Anti UI Slop `SKILL.md` says MIT in its metadata while its bundled `LICENSE` says Apache-2.0; preserve the upstream files and resolve this metadata discrepancy with the source before redistributing.
5. **Guardrails:** fixed UI contract, four acceptance criteria including the local scoreboard, limited runtime dependencies, six-component-file limit, and human ownership of tests and their lock.
6. **Verification:** CI and `npm run verify` run the test-lock check, design check, lint, unit tests, build, and desktop plus mobile Playwright e2e (Pixel 7 Chromium emulation).
7. **Release:** after local verification and deployment, run both desktop and mobile e2e projects against the live URL.

## Dependency policy

Runtime dependencies are limited to Next.js, React, and React DOM. Development dependencies provide TypeScript and ESLint checks, Tailwind's PostCSS integration, Vitest unit tests, Playwright browser tests, and the Next.js ESLint configuration. The New Game button uses a local shadcn-style source component instead of adding shadcn's Base UI runtime packages.

## Intended workflow

```
00-plan -> 01-game-logic (unit tests pass) -> 02-ui (desktop + mobile e2e pass)
        -> 03-design (design check + desktop + mobile e2e pass)
        -> 04-design-review -> 05-final-gate (npm run verify)
        -> deploy -> desktop e2e against live
```

Run prompts in Copilot Chat (agent mode) by typing `/` followed by the prompt name. Stop and report blockers when a required project file or script is absent.

## Commands

| Command | Purpose | Availability |
|---------|---------|--------------|
| `npm run verify` | Run all local quality gates | Available |
| `npm run check:tests` | Fail if `tests/` differs from its human-approved lock | Available |
| `npm run lock:tests` | Update the test lock after explicit human review/approval | Available; use only with approval |
| `npm run check:design` | Check design rules, MVP scope, and icon assets | Available |
| `BASE_URL=<url> npx playwright test --project=desktop --project=mobile` | Test desktop and mobile on a deployed site | Available after deployment; no live URL is configured |

The CI workflow installs Chromium and runs desktop Chrome plus Pixel 7 mobile emulation. It does not test a live deployment.

## Risks and mitigations

| Risk | Mitigation |
|------|------------|
| Tests are changed to make implementation pass | Human-owned tests/lock policy and `check:tests` |
| Generic or overdone UI | `docs/DESIGN.md`, `docs/UI-ANTI-SLOP.md`, and `check:design` |
| Scope creep | Four acceptance criteria, six-component-file limit, runtime dependency allowlist, and explicit out-of-scope list |
| Emoji or library icons replace required GIFs | UI instructions and desktop/mobile e2e coverage |
| GIF is broken or fails to load | Asset validation and browser-level load checks |
| Turns drift or the board mutates | Derive `nextPlayer` from the board and cover immutability in unit tests |
| Keyboard, focus, or reduced-motion regression | Accessibility instructions and desktop/mobile e2e coverage |
| CI or deployment is reported green without running | Check prerequisites and report blocked/not-verifiable status accurately |

## Version notes

Copilot agent and prompt metadata can vary by VS Code release. If an agent or prompt does not appear, verify the current VS Code format; do not change project behavior or relax guardrails merely to match a stale tool name.
