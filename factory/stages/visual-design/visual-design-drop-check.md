# Visual design: check the revert
The Standards reviewer checks a drop revert.

## Inputs
`reverted_sha`, `pr`, `git diff origin/main...HEAD`.

## Procedure
1. Check the revert removes exactly change N and nothing else.
2. Write `review-standards-<round>.md`, end with APPROVE or CHANGES.

Skills: code-review

## Boundaries
- Change nothing yourself. Retire once you approve.

## Outputs
`verdict: approved | revision_needed | human_decision_needed`
