# Choose and build
Pick the best idea and build the smallest working version.

Skills: loop-memory, tdd, evals-policy, preview-demo, privacy-rules, pre-work-checks

## Inputs
`ideas_file`, `critique_file` (absent if an idea was claimed), `branch`, `worktree`, `run_dir`.

## Procedure
1. Choose: best total score, weaknesses considered; user value over novelty. Write why in `ideas.md`.
2. Add all 8 to `ideas.json`: `candidate`, or `built` for the pick. Fields: `id` (kebab-case slug), `title`, `pitch`, `areas`, `date`, `task`, `status`, `pr`, `reason`. Re-read the file right before writing, keep other runs' entries, then `git -C ~/.local/share/codepat/loops commit -am "<identifier> ideas"`. If another run claimed the same idea, take your next best.
3. Start with `docs/agents/skill-routing.md`. Skills: `tdd` for logic; `better-ui`, the `better-*` skills in `apps/web/.agents/skills/` and `web-interface-guidelines` for UI (follow `apps/web/AGENTS.md`); `translations` for copy in every locale; `diagnosing-bugs` for failures; `resolving-merge-conflicts`; `steward` for PR checks. List skills used in `notes.md`.
4. Build the smallest version usable start to finish. Follow `AGENTS.md` and `docs/agents/`. It must be reachable via the app's navigation, translated in every shipped locale, and tested. Diff at most about 400 changed lines, not counting tests, locales and lockfiles.
5. A small additive migration only if the feature can't work without it: say so first in the PR body and add the `run migration` label.
6. Never send email or messages to real people, charge money, or call paid services.
7. Run with `PATH=/opt/homebrew/opt/node/bin:$PATH`: `pnpm exec turbo run typecheck test --filter=<workspaces touched>` and `pnpm check`.
8. From `apps/web`: `REACT_DOCTOR_NO_TELEMETRY=1 npx -y react-doctor@0.9.18 --no-telemetry --verbose --scope changed --base origin/main`. Fix every new error. Put the score in the PR's test evidence. Never `@latest`.
9. Commit, push, open a ready PR with labels `Feature` and `enhancement`. Title: Conventional Commit `feat(...)` matching the primary commit. End with `READY FOR REVIEW`.

## Boundaries
- No new dependencies, secrets or env vars. No evals unless evals-policy says so.

## Outputs
- `idea_id`, `pr`, `head_sha`, `migration: yes | no`.
