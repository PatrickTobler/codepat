# App UX: review, visual
Check the screens, not the code. Change nothing.

## Inputs
- `before_dir`, `after_dir`, `changes_dir`, `checks_file`, `round`

## Procedure
1. Run in a new Herdr tab, Claude (`--permission-mode bypassPermissions --model opus`), role `reviewer`. You get the joined screenshots, the close-ups and `checks.md`, not the code.
2. Run `improve-ui`'s audit (steps 1 to 5) on the changed screens. Each finding cites the Sokosumi design rule it breaks. It never writes `design-plans/`.
3. With `interface-review` and `design-principles`, check every size for overflow, clipped or overlapping text, spacing, alignment, contrast, tap targets, empty and error states, and whether the screens look like the rest of Sokosumi.
4. Write `review-visual-<round>.md`: skills named at the top, findings by severity, ending **APPROVE** or **CHANGES**.
5. Round cap: 3 rounds. A small leftover (one class, one line, one test) is applied by the builder and checked alone as round 4.
6. Retire the reviewer once it approves.

Skills: herdr-delegation, screens-and-checks

## Boundaries
- Change nothing.
- Never drop a whole PR over one small finding.

## Outputs
- `verdict: accepted | revision_needed | human_decision_needed`
- `round`
- `review_file`
