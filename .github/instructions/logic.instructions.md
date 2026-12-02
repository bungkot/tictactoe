---
applyTo: "src/lib/**"
---
- Functions must be pure and immutable. Do not import React or use `window`, `Date`, or `Math.random`.
- `makeMove` returns the SAME board for an invalid move (index outside 0..8, occupied cell, or finished game).
- Derive `nextPlayer` from the counts of X and O. Do not add separate turn state.
- Keep score updates as pure immutable functions; increment only the result for a completed win or draw.
- Require human-owned test coverage for every new function. If the required test is missing, ask the human to add or approve it; do not create, change, weaken, or regenerate tests or their lock.
