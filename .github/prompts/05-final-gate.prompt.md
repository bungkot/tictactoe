---
mode: agent
description: Final gate before deployment
---
Run `npm run verify` only when the application, dependencies, and scripts exist. Report the result of each stage accurately. If a check fails, fix
the implementation (not the tests) and run it again. If prerequisites are absent, report the gate as blocked; do not scaffold an application or claim a pass.
After a real local pass, provide a Vercel deployment checklist and the command `BASE_URL=<url> npx playwright test --project=desktop --project=mobile` for the live site. Live verification is a separate release gate.
