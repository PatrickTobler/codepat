# App UX: close
Act on Patrick's merge or delete reply and update memory.

## Inputs
- `reply: merge | delete`
- `pr`, `verified_sha`, `area`, `reason` (if Patrick gave one)

## Procedure
1. merge: follow the merge-procedure skill with the verified sha and the PR. When merged, set this PR's findings to `merged` in `app-ux/areas/<area>.json`. Report COMPLETED.
2. delete: `gh pr close --delete-branch`. Set this PR's findings to `rejected`. If Patrick says why, add the reason to `preferences.md` as a short rule. Report COMPLETED.
3. If Patrick's feedback states a general preference, add it to `preferences.md`.
4. Remove the worktree `~/workspaces/sokosumi-ux/<identifier>`.

Skills: merge-procedure, loop-memory

## Boundaries
- Do not redo review or screenshots because `main` moved.
- Only the foreman talks to Patrick.

## Outputs
- `result: merged | deleted | awaiting_external`
