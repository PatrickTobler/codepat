# Visual design: Standards review
The Standards reviewer checks the diff against the repo rules.

## Inputs
`git diff origin/main...HEAD`, repo `AGENTS.md`, `docs/agents/`, `round`. Codex while `codex-limit` exits 0, otherwise Claude.

## Procedure
1. Name your skills at the top of `<run_dir>/review-standards-<round>.md`.
2. Use the code-review skill's Standards axis. Check: tokens instead of raw values, both themes, accessibility, no behaviour change.
3. Rerun the react-doctor design command from the build stage. Each new error is a finding.
4. List findings by severity with the correction for each. End with APPROVE or CHANGES.
5. At round 4 (a single small fix applied), check only that change.

Skills: code-review, react-doctor

## Boundaries
- Change nothing yourself.
- At most 3 rounds. If the only open finding after round 3 is a small fix (one class, one line, one test), the builder applies it and you check only that as a final round 4. Never drop a whole PR over one small finding.
- Retire once you approve.

## Outputs
`verdict: approved | revision_needed | human_decision_needed`, `findings`, `round`, `leftover_is_small: yes | no`
