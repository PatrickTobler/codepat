# After
Redeploy with a clean database, redo the walkthrough, and capture before/after proof.

Skills: screens-and-checks, preview-demo, privacy-rules, loop-memory

## Inputs
`pr`, `preview`, `fixes`, `before_dir`; on a revision: Visual review file and `round`.

## Procedure
1. Comment `/deploy mainnet --reset-db`. Wait as in the Preview stage.
2. Redo the walkthrough with a new mailbox into `after/`, at the three sizes and with the checks. Rerun the Playwright spec, if any, against the preview: `E2E_BASE_URL=<preview> pnpm --filter web e2e` at all three sizes.
3. For every fix take a close screenshot of the changed area, before and after: `changes/N-before.png` and `changes/N-after.png`. A fix without both is dropped.
4. Fix problems on screens this PR adds or changes before the write-up. Problems that were already there are findings, not blockers.
5. On a Visual CHANGES revision, fix what it asks, push, redeploy and re-shoot.
6. End your turn with the line `AFTER READY`.

## Boundaries
- Do not pay, buy credits, connect real accounts or send invites.
- Do not keep a fix that lacks both screenshots.

## Outputs
- `after_dir`, `changes_dir`, `checks` (updated)
- `dropped`: fixes dropped for missing screenshots
