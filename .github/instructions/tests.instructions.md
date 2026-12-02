---
applyTo: "tests/**"
---
Tests and their lock are human-owned. Do not create, modify, delete, or weaken tests, and do not create or regenerate `.harness/tests.lock` without explicit human approval. If a test fails, change the implementation in `src/`. If you believe a test is wrong, stop and explain why in chat so a human can decide.

If the test suite or lock file is absent, report that it is unavailable; do not scaffold the application, invent tests, or initialize a lock to make verification pass.
