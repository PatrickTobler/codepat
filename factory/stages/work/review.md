# Review
Review the diff adversarially. Reviewers change nothing.
Skills: code-review

## Inputs
PR, head SHA, issue or spec, previous findings.

## Procedure
1. Run `reviewer-standards` and `reviewer-spec` in parallel, each in its own Herdr tab. Add `reviewer-visual` when the change shows on screen.
2. Each reviewer re-reads the diff from the PR, checks every claim in the PR description, and classifies findings as unambiguous or ambiguous.
3. Combine the verdicts: any `human_decision_needed` wins, then `revision_needed`, else `accepted`.
4. On `revision_needed`, send all unambiguous findings to the builder at once. Only reviewers that asked for changes review again.
5. At most 3 revision rounds. After round 3, if one small fix remains, apply it and have that reviewer check only that fix. Otherwise report what is left.

## Boundaries
Ambiguous findings go to a human, not to the builder. Never drop a whole PR over one small finding.

## Outputs
- `verdict`: `accepted` | `revision_needed` | `human_decision_needed`
- `findings`: location, severity, problem, impact, correction, unambiguous or ambiguous
- `score`: 0 to 1, from the `would-merge` scorer if it has run, else empty
