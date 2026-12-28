# Standards review
Review the diff against repo standards. Change nothing.

Skills: loop-memory, privacy-rules

## Inputs
`worktree`, `head_sha`, `round`. Worker: Codex while `codex-limit` exits 0, otherwise Claude. Codex starts with `--kind codex -- -s danger-full-access -a never`; Claude with `--kind claude -- --permission-mode bypassPermissions --model opus`.

## Procedure
1. Name your skills at the top of `review-standards-<round>.md`.
2. Use the `code-review` skill's Standards axis on `git diff origin/main...HEAD` against the repo's `AGENTS.md` and `docs/agents/`: correctness, security and permissions (can users see or change only what they should?), migrations, tests, i18n, accessibility.
3. Rerun `react-doctor` on the branch. Each new error is a finding.
4. List findings by severity. End with **APPROVE** or **CHANGES**. Give each unambiguous finding its correction.
5. In a final round 4, check only the one small change.

## Boundaries
- Change nothing.
- Do not talk to Patrick; report to the foreman.

## Outputs
`verdict: accepted | revision_needed | human_decision_needed` (APPROVE = accepted, CHANGES = revision_needed); `review_file`.
