# AGENTS.md

Exam MVP project: Next.js Tic-Tac-Toe. Read these in order before changing anything:

1. `.github/copilot-instructions.md`: primary rules and UI contract
2. `docs/ACCEPTANCE.md`: three acceptance criteria and their required evidence
3. `docs/DESIGN.md` and `docs/UI-ANTI-SLOP.md`: visual direction and prohibited patterns
4. `.github/instructions/*.instructions.md`: folder-specific rules
5. Relevant skills in `.github/skills/`: supplementary guidance only; project requirements and the pinned dependency versions take precedence. `shadcn` is opt-in and is not part of the current stack.

## Workspace status

This workspace currently contains project documentation and GitHub Copilot configuration, not the application scaffold. The commands and paths described here are target requirements, not proof that their implementations exist. For documentation-only or analysis tasks, do not create the application to make a check runnable. If required files or scripts are absent, report the check as blocked or not verifiable; never report it as passing.

## Verification and test ownership

When the application scaffold, dependencies, and scripts are present, run `npm run verify` and do not claim implementation completion until it passes.
Tests in `tests/` and `.harness/tests.lock` are human-owned: do not modify, delete, weaken, create, or regenerate them without explicit human approval.
