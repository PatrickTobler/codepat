# Handoff
Give Patrick the result and wait for his call.
Skills: pr-writeup, merge-procedure

## Inputs
PR, checks, review verdicts and rounds, remaining human decisions, proof links.

## Procedure
1. Mark the PR ready. Post the write-up as `pr-writeup` describes.
2. If `codepat automerge status` is `on`, run `codepat automerge check <pr> --verdict <verdict> --score <score>`. If it allows, run `codepat automerge merge <pr> ...` with the same flags, verify the merge, and report COMPLETED. If it does not allow, continue to step 3.
3. Open the `handoff` gate: report INPUT_REQUIRED with the PR, preview, Before | After and one recommendation. Patrick replies merge, delete, park or feedback; follow `merge-procedure`.

## Boundaries
Never merge outside `merge-procedure` or an allowed `automerge merge`.

## Outputs
- `handoff`: `merged` | `closed` | `parked` | `more_work` (with the feedback)
