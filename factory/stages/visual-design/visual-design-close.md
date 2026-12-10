# Visual design: close PR
Close the PR when Patrick says delete.

## Inputs
`reply: delete` and any reason, `pr`, `visual/history.json`.

## Procedure
1. `gh pr close <pr> --delete-branch`.
2. Set the 3 ideas to `rejected` in `visual/history.json`.
3. If Patrick says why, add the reason to `preferences.md` as a short rule.
4. Report COMPLETED. Remove the worktree.

Skills: loop-memory, merge-procedure

## Boundaries
- Only the foreman talks to Patrick.

## Outputs
`status: COMPLETED`
