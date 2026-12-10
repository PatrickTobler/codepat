# Revise
The builder fixes what reviewers or Patrick asked for.

Skills: loop-memory, tdd, screens-and-checks, privacy-rules

## Inputs
Every CHANGES review file, relayed at once; or Patrick's feedback; or a smaller-version request. `pr`, `worktree`.

## Procedure
1. Fix every finding. Use `diagnosing-bugs` before changing code for a failing test, check or preview.
2. Re-run typecheck, tests, `pnpm check` and `react-doctor` as in the build stage.
3. Push. If the UI changed, comment `/deploy mainnet` again, re-shoot only the changed steps, and refresh `checks.md`.
4. For a smaller-version request: narrow the PR on the same branch and restart review at round 1.
5. For Patrick's feedback after delivery: add a general preference to `preferences.md`. Later, post only changed steps with "(updated)" after the title.
6. Only reviewers that asked for changes review again.

## Boundaries
- At most 3 review rounds per reviewer. If one small fix remains after round 3, apply it; that reviewer checks only that change as round 4.
- Same branch, same PR.

## Outputs
- `back_to: demo | standards | spec | visual | delivery`
- `head_sha`.
