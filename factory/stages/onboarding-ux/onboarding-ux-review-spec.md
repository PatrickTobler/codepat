# Spec review
Check the PR does the chosen fixes and nothing more. Change nothing.

Skills: loop-memory

## Inputs
`worktree`, `head_sha`, `round`, `fixes` from `report.md`. Worker: Claude (`--permission-mode bypassPermissions --model opus`).

## Procedure
1. Name your skills at the top of `review-spec-<round>.md`.
2. Use the `code-review` skill's Spec axis. The spec is the 1-3 fixes chosen in `report.md`.
3. Does the PR do all of it and nothing more? Flag scope creep.
4. Flag a diff over about 400 changed lines (not counting tests, locales and lockfiles) that should be split.
5. List findings by severity. End with **APPROVE** or **CHANGES**.
6. In a final round 4, check only the one small change.

## Boundaries
- Change nothing.
- Do not talk to Patrick; report to the foreman.

## Outputs
`verdict: accepted | revision_needed | human_decision_needed` (APPROVE = accepted, CHANGES = revision_needed); `review_file`.
