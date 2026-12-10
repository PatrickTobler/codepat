# Visual design: merge
Merge what was verified, then close out memory.

## Inputs
`reply: merge`, `pr`, verified sha, `visual/history.json`.

## Procedure
1. Follow the merge-procedure skill: update the branch, compare patch ids of the verified and current head, `gh pr merge <pr> --squash --auto --delete-branch`, wait with `codepat-wait` in a Herdr tab (role `watcher`), report AWAITING_EXTERNAL and end the turn. Do not redo review or screenshots because `main` moved.
2. If the patch id differs, the Standards reviewer reviews the difference first. If GitHub reports a conflict, a designer resolves it with resolving-merge-conflicts and it is reviewed.
3. On a failed required check, fix it like review feedback.
4. Once merged, set the 3 ideas to `merged` in `visual/history.json`, report COMPLETED, remove the worktree.

Skills: merge-procedure, herdr-delegation, loop-memory

## Boundaries
- Never merge a PR that is not up to date with `main`.

## Outputs
`merged: yes | no`, `status: COMPLETED | AWAITING_EXTERNAL`
