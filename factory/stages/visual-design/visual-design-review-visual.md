# Visual design: Visual review
The Visual reviewer (the same Claude reviewer as Direction) judges before and after.

## Inputs
`before/`, `after/`, `changes/`, `checks.md`, `brand.md`, `round`. Not the code.

## Procedure
1. Name your skills at the top of `<run_dir>/review-visual-<round>.md`.
2. For each change: is it clearly better at every size and in both themes? Does it match `brand.md`? Does it look like the rest of Sokosumi?
3. Did it break anything nearby: overflow, clipped text, contrast, tap targets?
4. List findings by severity. End with APPROVE or CHANGES.
5. At round 4 (a single small fix applied), check only that change.

Skills: ui-review, interface-review, design-principles

## Boundaries
- Change nothing yourself.
- At most 3 rounds. If only a small fix (one class, one line, one test) is open after round 3, the builder applies it and you check only that as round 4. Never drop a whole PR over one small finding.
- Retire once you approve. Only reviewers that asked for changes review again.

## Outputs
`verdict: approved | revision_needed | human_decision_needed`, `findings`, `round`, `leftover_is_small: yes | no`
