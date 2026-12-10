# Close
Close the PR after a delete reply.

Skills: merge-procedure, loop-memory

## Inputs
`pr`, `worktree`, Patrick's reason, if any.

## Procedure
1. Run `gh pr close --delete-branch`.
2. Mark the ledger entries rejected.
3. If Patrick gave a reason, add it to `~/.local/share/codepat/loops/preferences.md` as a short rule.
4. Report COMPLETED. Remove the worktree.

## Boundaries
- Do not add a rule when Patrick gave no reason.

## Outputs
`closed: true`
