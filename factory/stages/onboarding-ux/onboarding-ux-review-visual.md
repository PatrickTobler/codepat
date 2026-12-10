# Visual review
Judge the screenshots, not the code. Change nothing.

Skills: screens-and-checks, loop-memory

## Inputs
Joined screenshots in `before/`, `after/`, `changes/`, and `checks.md`. No code. Worker: Claude (`--permission-mode bypassPermissions --model opus`). Runs after `AFTER READY`.

## Procedure
1. Name your skills at the top of `review-visual-<round>.md`.
2. Run `improve-ui`'s audit (steps 1-5) on the changed screens. Each finding cites the Sokosumi design rule it breaks. Never write `design-plans/`.
3. With `interface-review` and `design-principles`, check every size for overflow, clipped or overlapping text, spacing, alignment, contrast, tap targets, empty and error states, and whether the screens look like the rest of Sokosumi.
4. List findings by severity. End with **APPROVE** or **CHANGES**.
5. At most 3 rounds. If the only open finding after round 3 is a small fix, the builder applies it and you check only that change as round 4.

## Boundaries
- Change nothing; do not read the code.
- Never drop a whole PR over one small finding.

## Outputs
`verdict: accepted | revision_needed | human_decision_needed`; `review_file`; `round`.
