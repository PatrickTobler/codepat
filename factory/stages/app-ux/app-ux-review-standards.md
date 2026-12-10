# App UX: review, standards
Review the diff against the repo's coding standards. Change nothing.

## Inputs
- `worktree`, `branch`, `round`, `sha`

## Procedure
1. Run in a new Herdr tab, Codex while `codex-limit` exits 0 (`--kind codex -- -s danger-full-access -a never`), otherwise Claude (`--permission-mode bypassPermissions --model opus`). Attach with role `reviewer`.
2. Apply the `code-review` skill's Standards axis to `git diff origin/main...HEAD` against the repo's `AGENTS.md` and `docs/agents/`: correctness; security and permissions (can users see or change only what they should?); migrations; tests; i18n; accessibility.
3. Rerun `react-doctor` on the branch. Each new error is a finding.
4. Name your skills at the top of `review-standards-<round>.md`. List findings by severity. End with **APPROVE** or **CHANGES**.
5. Round cap: 3 rounds. If the only open finding after round 3 is a small fix (one class, one line, one test), the builder applies it and you check only that change as round 4.
6. Retire the reviewer once it approves.

Skills: herdr-delegation, evals-policy

## Boundaries
- Change nothing. Do not run extra evals; if more are needed, say so in the task.
- Never drop a whole PR over one small finding.

## Outputs
- `verdict: accepted | revision_needed | human_decision_needed`
- `round`
- `spec_approved: true | false`
- `review_file`
