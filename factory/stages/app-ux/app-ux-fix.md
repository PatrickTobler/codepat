# App UX: fix
Implement the chosen fixes, or the changes a reviewer or Patrick asked for.

## Inputs
- `fixes`, `report_file`, `worktree`, `branch`
- `review_files`: CHANGES files to apply, relayed at once (empty on the first pass)
- `feedback`: Patrick's feedback, if any

## Procedure
1. Read the repo's `docs/agents/skill-routing.md`. Remove the `apps/web/.app-ux-baseline` marker on the first pass.
2. Implement following the repo's `AGENTS.md`. Name the skills you use and list in `notes.md` what each was used for:
   - Logic and data: `tdd`, one behaviour at a time.
   - UI: `better-ui` and the `better-*` skills in `apps/web/.agents/skills/`, `web-interface-guidelines`, `apps/web/AGENTS.md`.
   - Copy: `translations`, every shipped locale.
   - Failing test, check or preview: `diagnosing-bugs` first. Conflicts: `resolving-merge-conflicts`. PR checks: `steward`.
3. If `apps/web/e2e/` exists, write the persona A happy path you demoed as a Playwright spec (no real data), commit it with the PR.
4. Run `pnpm exec turbo run typecheck test --filter=web` (plus other touched workspaces) and `pnpm check`, with `PATH=/opt/homebrew/opt/node/bin:$PATH`.
5. From `apps/web` run `REACT_DOCTOR_NO_TELEMETRY=1 npx -y react-doctor@0.9.18 --no-telemetry --verbose --scope changed --base origin/main`. Fix every new error. Never `@latest`. Put the score in the PR's test evidence.
6. Commit, push. A problem on a screen this PR changes is fixed before write-up; older problems are findings.

Skills: evals-policy, privacy-rules, pr-writeup

## Boundaries
- No new dependencies or schema changes.
- No evals unless Soko Bot or Cuso behaviour changed.

## Outputs
- `sha`: pushed head
- `pending_reviewers: standards | spec | both`
- End with the line `READY FOR REVIEW`.
