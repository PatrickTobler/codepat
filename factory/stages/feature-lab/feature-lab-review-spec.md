# Spec review
Check that the PR does all of the chosen idea and nothing more.

Skills: herdr-delegation, code-review

## Inputs
`pr`, `idea_id`, `ideas_file`, `critique_file`, `round` (starts at 1), `run_dir`.

## Procedure
1. Run as Claude in its own new tab.
2. Name your skills at the top of `review-spec-<round>.md`.
3. Apply the code-review Spec axis. The spec is the chosen idea's entry in `ideas.md` (and `critique.md`).
4. Flag missing parts, scope creep, and a diff over about 400 changed lines (not counting tests, locales and lockfiles) that should be split.
5. List findings by severity. End with APPROVE or CHANGES.
6. Unambiguous findings go back to the builder with the correction. Only ambiguous findings reach a human.

## Boundaries
- Change nothing.
- Round cap: 3 rounds. A lone small leftover (one class, one line, one test) is applied by the builder and checked alone as round 4. Never drop a whole PR over it.
- Retire yourself once you approve.

## Outputs
- `verdict: accepted | revision_needed | human_decision_needed`
- `review_file`, `round`.
