# App UX: review, spec
Check the PR does the chosen fixes and nothing more. Change nothing.

## Inputs
- `worktree`, `branch`, `round`, `fixes`, `report_file`

## Procedure
1. Run in a new Herdr tab, Claude (`--permission-mode bypassPermissions --model opus`), role `reviewer`. Runs in parallel with Standards when the runtime allows.
2. Apply the `code-review` skill's Spec axis. The spec is the 1 to 3 fixes chosen in `report.md`. Does the PR do all of it and nothing more?
3. Flag scope creep. Flag a diff over about 400 changed lines (not counting tests, locales and lockfiles) that should be split.
4. Name your skills at the top of `review-spec-<round>.md`. List findings by severity. End with **APPROVE** or **CHANGES**.
5. Round cap: 3 rounds. A small leftover after round 3 (one class, one line, one test) is applied by the builder and checked alone as round 4.
6. Retire the reviewer once it approves.

Skills: herdr-delegation

## Boundaries
- Change nothing.
- Never drop a whole PR over one small finding.

## Outputs
- `verdict: accepted | revision_needed | human_decision_needed`
- `round`
- `standards_approved: true | false`
- `review_file`
