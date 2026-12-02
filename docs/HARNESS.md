# GitHub Copilot Harness

This harness records both the project's intended checks and the files that are actually present. Instructions and workflow configuration do not prove that an application, test suite, or npm script exists.

## Current workspace status

| Area | Present | Status |
|------|---------|--------|
| Project rules and design/acceptance docs | `AGENTS.md`, `.github/copilot-instructions.md`, `docs/*.md` | Available as specifications |
| Copilot instructions, agents, and prompts | `.github/instructions/`, `.github/agents/`, `.github/prompts/` | Available |
| GitHub Actions workflow | `.github/workflows/ci.yml` | Configured, but cannot run until the app manifest, npm lockfile, scripts, source, and tests exist |
| Application and package scripts | `package.json`, `src/` | Absent |
| Unit/e2e tests and test lock | `tests/`, `.harness/tests.lock` | Absent; human-owned if/when introduced |
| Icon assets and generator | `public/icons/`, `scripts/make-icons.py` | Absent; requirements are specified in `docs/ASSETS.md` |
| CODEOWNERS and PR template | repository-level files | Absent; not part of the current guardrails |
| Deployment target | live URL | Not provided; live verification remains a post-deployment release gate |

Do not scaffold the application to make documentation or harness checks runnable. Report absent prerequisites as blocked or not verifiable, never as passing.

## Harness components

1. **Context:** `AGENTS.md`, `.github/copilot-instructions.md`, and `.github/instructions/*.instructions.md`.
2. **Workflows:** `.github/prompts/00..05` for planning, logic, UI, design, review, and final verification.
3. **Agents:** `logic-engineer` for pure game logic, `ui-designer` for the bounded interface, `qa-reviewer` for read-only review, and `accessibility-runtime-tester` for read-only browser accessibility checks.
4. **Skills:** `anti-ui-slop` is supplementary for UI tasks; Vercel React guidance applies only when compatible with the project's pinned versions; `shadcn` is opt-in and not part of the stack. Skills never override project docs or authorize new dependencies or external services. The vendored Anti UI Slop `SKILL.md` says MIT in its metadata while its bundled `LICENSE` says Apache-2.0; preserve the upstream files and resolve this metadata discrepancy with the source before redistributing.
5. **Guardrails:** fixed UI contract, three acceptance criteria, limited runtime dependencies, six-component-file limit, and human ownership of tests and their lock.
6. **Verification:** the CI workflow is configured for test-lock check, design check, lint, unit tests, build, and desktop Playwright e2e. The actual scripts and test suite are not present yet.
7. **Release:** after local verification and deployment, run the same desktop e2e project against the live URL.

## Intended workflow

```
00-plan -> 01-game-logic (unit tests pass) -> 02-ui (desktop e2e passes)
        -> 03-design (design check + desktop e2e pass)
        -> 04-design-review -> 05-final-gate (npm run verify)
        -> deploy -> desktop e2e against live
```

Run prompts in Copilot Chat (agent mode) by typing `/` followed by the prompt name. Stop and report blockers when the relevant project files or scripts are absent.

## Intended commands

| Command | Purpose | Availability |
|---------|---------|--------------|
| `npm run verify` | Run all local quality gates | Not runnable until package scripts and dependencies exist |
| `npm run check:tests` | Fail if `tests/` differs from its human-approved lock | Test suite and lock are absent |
| `npm run lock:tests` | Update the test lock after explicit human review/approval | Never run autonomously; script is absent |
| `npm run check:design` | Check design rules, MVP scope, and icon assets | Script and assets are absent |
| `BASE_URL=<url> npx playwright test --project=desktop` | Test a deployed site | Requires a deployed URL and installed Playwright |

The current CI workflow installs Chromium and runs the **desktop** Playwright project only. It does not configure mobile e2e or test a live deployment.

## Risks and mitigations

| Risk | Mitigation |
|------|------------|
| Tests are changed to make implementation pass | Human-owned tests/lock policy and `check:tests` once implemented |
| Generic or overdone UI | `docs/DESIGN.md`, `docs/UI-ANTI-SLOP.md`, and `check:design` once implemented |
| Scope creep | Three acceptance criteria, six component files, runtime dependency allowlist, and explicit out-of-scope list |
| Emoji or library icons replace required GIFs | UI instructions and desktop e2e coverage once implemented |
| GIF is broken or fails to load | Planned asset validation and browser-level load checks |
| Turns drift or board state mutates | Derive `nextPlayer` from the board and add human-approved immutability tests |
| Keyboard, focus, or reduced-motion regression | Accessibility instructions and runtime checks when a runnable site is available |
| CI or deployment is reported green without running | Check prerequisites and report blocked/not-verifiable status explicitly |

## Version notes

Copilot agent and prompt metadata can vary by VS Code release. If an agent or prompt does not appear, verify the current VS Code format; do not change project behavior or relax guardrails merely to match a stale tool name.
