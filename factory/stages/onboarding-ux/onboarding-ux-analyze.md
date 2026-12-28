# Analyze
Turn the walkthrough into a ranked report and pick 1-3 fixes.

Skills: loop-memory, screens-and-checks

## Inputs
`before_dir`, `checks`, `audit`, `known_findings`.

## Procedure
1. Write `report.md`. Put the ux-audit verdict and hard gates first.
2. List (a) Broken: anything failing, erroring, 404ing, inaccessible or collapsing.
3. List (b) Improvements, ranked by user impact.
4. For each finding, cite its screenshot and say whether it is new against the ledger.
5. Pick 1-3 fixes. Broken items come first. Keep them small and reviewable: no new dependencies, no schema changes.
6. Note in `notes.md` which skills you used for what.

## Boundaries
- Do not pick a fix that needs a new dependency or schema change.
- Do not re-report ledger findings as new.

## Outputs
- `report`: path to `report.md`
- `fixes`: list of 1-3 chosen fixes (the Spec reviewer's spec)
- `proposals_pool`: improvements not chosen
