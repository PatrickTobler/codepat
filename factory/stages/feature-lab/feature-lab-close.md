# Close
Apply Patrick's decision and clean up.

Skills: merge-procedure, loop-memory

## Inputs
`reply`, `pr`, `idea_id`, `worktree`, `branch`.

## Procedure
1. Follow merge-procedure for `merge`.
2. `merge`: once merged, set the idea to `merged`; report COMPLETED.
3. `delete`: close the PR and delete the branch (`gh pr close <pr> --delete-branch`). Set the idea to `rejected` with Patrick's reason. If the reason is general, add a short rule to `preferences.md`. Report COMPLETED.
4. `park`: `gh pr close <pr>` without deleting the branch. Set the idea to `parked`. Report COMPLETED.
5. `next_only`: the idea is already `requested`. Report COMPLETED.
6. After merge or close, remove the worktree.
7. Commit changes in `~/.local/share/codepat/loops`.

## Boundaries
- Don't redo review or screenshots because `main` moved.
- Never delete `ideas.json` entries.

## Outputs
- `result: completed | awaiting_external`
