# Standards review
Check the diff against the repo's standards.

Skills: herdr-delegation, code-review, react-doctor

## Inputs
`pr`, `branch`, `worktree`, `round` (starts at 1), `run_dir`.

## Procedure
1. Run `codex-limit`: exit 0 means Codex, otherwise Claude. Use a new tab, never the builder's session.
2. Name your skills at the top of `review-standards-<round>.md`.
3. Apply the code-review Standards axis to `git diff origin/main...HEAD` against `AGENTS.md` and `docs/agents/`: correctness; security and permissions (can users see or change only what they should?); migrations; tests; i18n; accessibility.
4. Rerun `react-doctor` on the branch. Each new error is a finding.
5. List findings by severity. End with APPROVE or CHANGES.
6. Unambiguous findings go back to the builder with the correction. Only ambiguous findings reach a human.

## Boundaries
- Change nothing.
- Round cap: 3 rounds. If the only open finding after round 3 is a small fix (one class, one line, one test), the builder applies it and you check only that change as round 4. Never drop a whole PR over one small finding.
- Retire yourself once you approve.

## Outputs
- `verdict: accepted | revision_needed | human_decision_needed`
- `review_file`, `round`.
