# AGENTS.md

Exam MVP project: Next.js Tic-Tac-Toe. Read these in order before changing anything:

1. `.github/copilot-instructions.md`: primary rules and UI contract
2. `docs/ACCEPTANCE.md`: three acceptance criteria and their required evidence
3. `docs/DESIGN.md` and `docs/UI-ANTI-SLOP.md`: visual direction and prohibited patterns
4. `.github/instructions/*.instructions.md`: folder-specific rules
5. Relevant skills in `.github/skills/`: supplementary guidance only; project requirements and the pinned dependency versions take precedence. `shadcn` is opt-in and is not part of the current stack.

## Workspace status

The workspace contains the Next.js application, project documentation, required icon assets, and the verification harness. A live deployment URL is not configured. For documentation-only or analysis tasks, do not change application code to make a check runnable. If a required check or deployment prerequisite is unavailable, report it as blocked or not verifiable; never report it as passing.

## Verification and test ownership

Run `npm run verify` before claiming the implementation is complete. Tests in `tests/` and `.harness/tests.lock` are human-owned: do not modify, delete, weaken, create, or regenerate them without explicit human approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
