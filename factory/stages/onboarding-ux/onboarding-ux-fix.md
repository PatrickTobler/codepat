# Fix
Implement the chosen fixes, check them, and hand off for review.

Skills: loop-memory, screens-and-checks, evals-policy, privacy-rules

## Inputs
`fixes`, `worktree`, `pr`, `preview`; on a revision: `review_files`, `review_targets`, `final_round`.

## Procedure
1. Read the repo's `docs/agents/skill-routing.md`. Remove the marker. Follow the repo's `AGENTS.md`; web code follows `apps/web/AGENTS.md`.
2. Use these skills and name them when handing out work: logic and data `tdd` (one behaviour at a time); UI `better-ui` and the `better-*` skills it points to in `apps/web/.agents/skills/`, plus `web-interface-guidelines`; copy `translations` for every shipped locale; a failing test, check or preview `diagnosing-bugs` before changing code; `improve-ui` audit (steps 1-5) for drift from Sokosumi's design system; conflicts with `main` `resolving-merge-conflicts`; PR checks `steward`.
3. Run with `PATH=/opt/homebrew/opt/node/bin:$PATH`: `pnpm exec turbo run typecheck test --filter=web` (plus other touched workspaces) and `pnpm check`.
4. From `apps/web` run `REACT_DOCTOR_NO_TELEMETRY=1 npx -y react-doctor@0.9.18 --no-telemetry --verbose --scope changed --base origin/main`. Fix every new error. Put the score in the PR's test evidence. Never `@latest`.
5. If `apps/web/e2e/` exists, write the persona A happy path you demoed as a Playwright spec there (no real data) and commit it.
6. Apply evals-policy: run evals only if Soko Bot or Cuso behaviour changed.
7. Commit and push. On a revision apply each CHANGES finding; for a `final_round` apply only the one small finding.
8. End your turn with the line `READY FOR REVIEW`.

## Boundaries
- No new dependencies or schema changes.
- Never `@latest` for react-doctor.

## Outputs
- `head_sha`
- `review_targets: standards | spec | both` (`both` on first pass)
- `final_round: true | false`
