# The factory

`factory/` defines how CodePat builds Sokosumi: workers, a blueprint of stages with gates, automations, scorers and benchmarks, in the [Open Factory Spec](open-factory-spec/SPEC.md) v0.1 format. CodePat is the runtime.

## Run
- `codepat factory validate` checks the tree. Run it in CI and after every edit.
- `codepat factory brief <automation|stage>` prints what the foreman and the stage's worker read.
- `codepat factory stage <next-stage> key=value ...` (inside a turn) records a stage move in `state.sqlite` (`factoryStages`).

## Flow
Chat and Sokosumi tasks enter at the blueprint start: `research` for a bounded question, `work` for anything else. `work` is triage, optional spec (gate `approval`), implement, review, handoff (gate `handoff`). The loops (`onboarding-ux`, `app-ux`, `visual-design`, `feature-lab`) and `maintenance` are scopes started by schedule automations.

Review ends in `accepted`, `revision_needed` or `human_decision_needed`. Unambiguous findings go back to the builder; only ambiguous ones reach Patrick. At most 3 rounds, then one small leftover gets a final check; a whole PR is never dropped for one small finding.

Loops skip a run while 15 or more loop PRs are open (`x-codepat.backlogGate`).

## Auto-merge
Off by default. `codepat automerge on|off|status` flips it with no deploy (`CODEPAT_AUTOMERGE=off` also forces it off). `codepat automerge check|merge <pr> --verdict accepted --score 0.95` applies the policy in `factory.yaml` `x-codepat.autoMerge`: named categories only (docs, copy), small diffs, green checks, accepted verdict, score at or above the minimum, a denylist (migrations, auth, billing, credits, CI, dependencies) and a daily limit. Every merge is logged in `automerge.jsonl`. Add a category only after scorer results justify it.

## Measure
`node scripts/factory-score.ts <task-id> <scorer>` judges a task's comments against a scorer rubric with `claude -p` and appends to `factory/scores.jsonl` in the data dir. Scorers: `would-merge` (predicts Patrick's decision from `preferences.md`), `code-quality`, `proof-validity`, `stage-transitions`, `efficiency`. Benchmarks in `factory/benchmarks/` pin real merged fixes to base commits for comparing builder models; there is no replay runner yet.

## Browser access
- Local checkouts: Cloudflare's always-pass Turnstile keys (`pnpm env:bootstrap`), so sign-in solves itself.
- Previews and production: never set the always-pass secret there. Previews use the production database, so a secret that accepts any token would let anyone past the captcha. Use a dedicated Chrome profile that Patrick signs into once, attached to the chrome-devtools MCP (read-only on production), or `scripts/preview-account.ts adopt` with a mailbox for previews.

## Upgrade
The bridge reads `factory/` from the running release. Deploying means a new release directory and a bridge restart in a maintenance window (docs/operations.md). Until then the running bridge ignores `factory/`, and the Sokosumi schedules still point at the old runbooks. After deploy, change each schedule description to `Run automation <name>: node codepat factory brief <name>`.
