# Visual design: build
Implement the approved ideas, one commit per idea, and make every check pass.

## Inputs
`approved_picks`, `worktree`, `branch`, `pr`, `mode: initial | revision | feedback | small_fix`, review files to fix (all CHANGES files at once).

## Procedure
1. Follow the repo `AGENTS.md` and `apps/web/AGENTS.md`: semantic tokens from `globals.css`, no raw Tailwind palette colours, no hex, rgb or hsl. Add a token in both themes only when none fits.
2. On `initial`, remove the marker `apps/web/.visual-baseline`.
3. Run with `PATH=/opt/homebrew/opt/node/bin:$PATH`: `pnpm exec turbo run typecheck test --filter=web` and `pnpm check`. From `apps/web`: `REACT_DOCTOR_NO_TELEMETRY=1 npx -y react-doctor@0.9.18 --no-telemetry design --verbose --scope changed --base origin/main`. Fix every new error.
4. Commit and push, one commit per idea. On `revision` or `feedback`, fix, commit, push.
5. On `small_fix` (the only open finding is one class, one line or one test), apply only that.
6. A failing test, check or preview: use diagnosing-bugs before changing code. Conflicts with `main`: resolving-merge-conflicts.
7. Update `notes.md` with skills used for what.

Skills: react-doctor, better-ui, token-mapping, diagnosing-bugs, resolving-merge-conflicts, steward, pre-work-checks

## Boundaries
- Visual only. No new dependencies, schema or API changes, behaviour changes.
- Run no local Sokosumi dev server or build.

## Outputs
`head_sha`, `commits: per idea`, `checks_passed: yes | no`
