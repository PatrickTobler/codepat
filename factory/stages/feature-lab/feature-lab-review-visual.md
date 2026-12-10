# Visual review
Judge the screens, not the code.

Skills: herdr-delegation, screens-and-checks, improve-ui, interface-review, design-principles

## Inputs
Joined screenshots and close-ups in `demo/`, `checks.md`, `round` (starts at 1). Not the code.

## Procedure
1. Run as Claude in its own new tab, after the builder ends with `DEMO READY`.
2. Name your skills at the top of `review-visual-<round>.md`.
3. Run `improve-ui`'s audit (steps 1-5) on the changed screens. Put findings in the review file. Never write `design-plans/`. Each finding cites the Sokosumi design rule it breaks.
4. With `interface-review` and `design-principles`, check every size for overflow, clipped or overlapping text, spacing, alignment, contrast, tap targets, empty and error states, and whether the screens look like the rest of Sokosumi.
5. List findings by severity. End with APPROVE or CHANGES.
6. Unambiguous findings go back to the builder; only ambiguous ones reach a human.

## Boundaries
- Change nothing.
- Round cap: 3 rounds. A lone small leftover is applied by the builder and checked alone as round 4.
- Retire yourself once you approve.

## Outputs
- `verdict: accepted | revision_needed | human_decision_needed`
- `review_file`, `round`.
