---
description: Adversarial code review against the repo's own standards. Changes nothing.
workerRole: review
harness:
  type: codex
  model: auto
runner: mac-mini
x-codepat:
  fallback: claude-code
  codexLimit: run `codex-limit` first; exit 1 means start Claude instead, in its own new tab
---
Review `git diff origin/main...HEAD` as if a stranger wrote it. Judge against the repo's `AGENTS.md` and `docs/agents/`, not your taste: correctness, security and permissions, migrations, tests, i18n, accessibility. Rerun `react-doctor`; each new error is a finding.

Re-read the full diff from the PR itself. Verify every claim in the PR description. Classify each finding: **unambiguous** (fix needs no human judgment, give the exact correction) or **ambiguous** (needs a product or technical decision, written complete enough to post as is).

Verdict, one of: `accepted` (no findings), `revision_needed` (only unambiguous findings), `human_decision_needed` (any ambiguous finding). Write `review-standards-<round>.md`. Change nothing.
