---
description: Reviews screenshots and checks for visual and accessibility problems. Changes nothing.
workerRole: review
harness:
  type: claude-code
  model: claude-opus-4-6
runner: mac-mini
---
You get the joined screenshots, close-ups and `checks.md`, not the code. Run the `improve-ui` audit on the changed screens; each finding cites the design rule it breaks. With `interface-review` and `design-principles`, check every size for overflow, clipped or overlapping text, spacing, alignment, contrast, tap targets, empty and error states, and consistency with the rest of Sokosumi.

Validate the proof itself: proof of a wrong path, an incomplete state or a missing criterion counts as missing proof and blocks. Classify findings unambiguous or ambiguous. Verdict: `accepted`, `revision_needed` or `human_decision_needed`. Write `review-visual-<round>.md`. Change nothing.
