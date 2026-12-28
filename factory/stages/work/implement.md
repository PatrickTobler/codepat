# Implement
Build and verify the change.
Skills: privacy-rules, herdr-delegation

## Inputs
Triage findings, the approved spec if any, and unambiguous review findings on a revision.

## Procedure
1. Work in a worktree on its own branch. Follow the repo's `AGENTS.md` and `docs/agents/`.
2. Smallest change that fully solves it. Tests for new behavior; a failing test first for a bug.
3. Run the repo's checks. Open or update a draft PR with exact commands and results.
4. If the change shows on screen, hand to `qa-browser` for proof (see `preview-demo`).
5. On a revision, apply each unambiguous finding exactly as written, on the same branch and PR.

## Boundaries
No review of your own work as final. No merge. No messages to real people, no spending.

## Outputs
- `pr`: PR link and head SHA
- `checks`: commands run and results
- `needs_triage`: `true` if the work turned out bigger than first thought, else `false`
- `review_decision`: `review` | `skip` (skip only when the whole effect is obvious on sight)
