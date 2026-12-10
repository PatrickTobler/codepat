# Before walkthrough
Walk the onboarding as a first-time user and record what you see.

Skills: screens-and-checks, privacy-rules, preview-demo, loop-memory

## Inputs
`preview`, `run_dir`, `known_findings`.

## Procedure
1. Use the `ux-audit` skill, scoped to the onboarding flow, persona "first-time visitor who only has the link". Run phases 1-4 and 6.
2. Use the chrome-devtools MCP in a new isolated page. Start at the preview root. Click and type only: no URL jumps, no JavaScript form filling, no test-auth shortcuts.
3. Get the email code with `node ~/.local/share/codepat/current/scripts/mailbox.ts create|code <run>/mailbox-<phase>.json`.
4. Shoot every distinct screen to `before/NN-<slug>`, at the three sizes and with the checks from screens-and-checks. Record results in `checks.md`.
5. Continue until the normal app, with nothing left to set up.
6. Take the skip path on payment, credits, real account connections and invites.

## Boundaries
- Do not pay, buy credits, connect real accounts or send invites.
- Do not start with a URL jump or a test-auth shortcut.
- A sweep without real interaction ends as verdict Incomplete.

## Outputs
- `before_dir`: `before/` screenshots
- `checks`: path to `checks.md`
- `audit`: ux-audit verdict and hard-gate results
