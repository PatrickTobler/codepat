---
name: evals-policy
description: When and how to run Soko Bot and Cuso evals in the loops, overriding the repo's docs/agents/evals.md because evals cost real money. Use when a PR might change bot behaviour.
---

# Evals policy

The repo's `docs/agents/evals.md` asks for full suites with three repeats. Every case calls Soko Bot's model and an Opus judge through the shared AI Gateway key, which is real money, so this policy overrides it.

- Run evals only when the PR changes how Soko Bot or Cuso behaves: a prompt, skill, tool or its description, version, model, the classifier, the context packet, or a Core check on bot answers. UI, copy, layout and non-bot features never need them.
- When needed, run only the cases the change touches, once: `sokosumi evals run --cases <ids> --repeats 1 --wait --tick` against this PR's preview. Never a whole suite, never repeats, never against mainnet or preprod, never the admin "Run evals" button.
- Paste that run (`sokosumi evals show RUN_ID --markdown`) in the PR's Evidence.
- Without a run, write: "No Soko Bot or Cuso behaviour change; no evals run."
- If a reviewer asks for more eval runs, say so in the task instead of running them.

## Per loop

- feature-lab, onboarding-ux, app-ux: policy applies as written.
- visual: loop is visual only, so evals should never apply; use the "no evals run" line.
