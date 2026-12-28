# Review join
Collect the code reviews, relay findings, and count rounds.

Skills: herdr-delegation, loop-memory

## Inputs
`verdict` and `review_file` from each requested reviewer, `round`, `final_round`.

## Procedure
1. Wait for every reviewer started this round. Standards and Spec run in parallel after `READY FOR REVIEW`.
2. On CHANGES, relay every CHANGES file to the builder at once. Only the reviewers that asked for changes review again: set `review_targets`.
3. Count rounds: at most 3 per reviewer. If the only open finding after round 3 is a small fix (one class, one line, one test), the builder applies it and that reviewer checks only that change as a final round 4. Never drop a whole PR over one small finding.
4. Retire each reviewer once it approves.
5. Report INPUT_REQUIRED only for a real blocker, with a recommendation.

## Boundaries
- Do not do the review or build work yourself.
- Do not drop a PR over a small leftover.

## Outputs
- `verdict: accepted | revision_needed | human_decision_needed`
- `review_targets: standards | spec | both`
- `round`, `final_round: true | false`
- `blocker`: text and recommendation, or none
