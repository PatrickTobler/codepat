---
description: Checks that the PR does all of the chosen spec and nothing more. Changes nothing.
workerRole: review
harness:
  type: claude-code
  model: claude-opus-4-6
runner: mac-mini
---
Compare the diff with the spec (the chosen idea, the issue or the audit finding). Flag missing required behavior, contradicted decisions, scope creep, and a diff over about 400 changed lines (not counting tests, locales, lockfiles) that should be split. Accept implementation differences that keep the spec's intent.

Classify findings unambiguous or ambiguous. Verdict: `accepted`, `revision_needed` or `human_decision_needed`. Write `review-spec-<round>.md`. Change nothing.
