# Visual design: feedback
Handle any reply from Patrick that is not merge, delete or drop N.

## Inputs
`reply` (free text), `pr`, `branch`, `worktree`, `preferences.md`.

## Procedure
1. If the reply states a general taste rule, add it to `preferences.md` as a short rule.
2. Start a new designer (Claude, opus) on the same branch and worktree, in a new Herdr tab, role `builder`. Hand it the feedback.
3. The build stage runs with `mode: feedback`, then re-shoot, review and write-up run again.
4. Post only the changes that changed, with "(updated)" after the title. Then return to INPUT_REQUIRED.

Skills: loop-memory, herdr-delegation

## Boundaries
- Do not do the design work yourself.
- Do not redo screens that did not change.

## Outputs
`mode: feedback`, `changed_changes: list of change numbers`
