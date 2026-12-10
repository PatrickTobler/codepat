# Merge
Merge the verified PR and update the ledger.

Skills: merge-procedure, herdr-delegation, loop-memory

## Inputs
`pr`, `verified_sha`, repo `masumi-network/sokosumi`, `worktree`.

## Procedure
1. Follow the merge-procedure skill: update-branch, patch-id check against the verified sha, `gh pr merge <pr> --squash --auto --delete-branch`, watcher with role `watcher`, AWAITING_EXTERNAL, exit codes 0/1/3.
2. A different patch id means the Standards reviewer reviews the difference first. A conflict goes to a builder, then review.
3. Once merged: mark the ledger entries merged and report COMPLETED.
4. Remove the worktree.

## Boundaries
- Do not redo review or screenshots just because `main` moved.
- Do not wait inside your turn.

## Outputs
`merge_result: merged | check_failed | main_moved`
