# Visual design: drop a change
Remove one change from the PR when Patrick says "drop N".

## Inputs
`reply: drop N`, `pr`, `branch`, commit of change N.

## Procedure
1. Revert the commit of change N. Push.
2. Update the PR body (remove the row for change N).
3. Set that idea to `rejected` in `visual/history.json`.
4. Report `reverted_sha` for the Standards check.

Skills: loop-memory, pr-writeup

## Boundaries
- Do not touch the other changes.

## Outputs
`reverted_sha`, `dropped_idea`
