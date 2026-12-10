# App UX: analyze
Turn the walkthroughs into a ranked report and pick 1 to 3 fixes.

## Inputs
- `before_dir`, `checks_file`, `area`, `run_dir`, `lens`

## Procedure
1. Write `report.md` in the run directory. Put the ux-audit verdict and hard gates first, per persona.
2. List (a) Broken, then (b) Improvements, ranked by user impact.
3. Give each finding a stable id `<area>/<route>/<short-slug>`. Cite its screenshot and say whether it is new.
4. Pick 1 to 3 fixes. Broken items come first. Keep them small and reviewable: no new dependencies, no schema changes.
5. For screens that drift from Sokosumi's own design system, use `improve-ui`'s audit (steps 1 to 5).

Skills: ux-audit, improve-ui, loop-memory

## Boundaries
- Do not change code in this stage.
- Do not quote real user content.

## Outputs
- `report_file`
- `fixes`: the 1 to 3 chosen finding ids
- `broken`: all broken finding ids
