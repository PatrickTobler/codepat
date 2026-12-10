# App UX: after
Redeploy with a reset database and shoot the after screens.

## Inputs
- `pr`, `preview_url`, `fixes`, `before_dir`, `visual_files` (CHANGES from Visual, if any)

## Procedure
1. Comment `/deploy mainnet --reset-db` and wait as in `app-ux-preview` step 4. The reset restores the copy; adopt Patrick's account again with a new mailbox if a fix is on his screens.
2. Re-shoot every screen a fix touches at the three sizes into `after/`, with the checks. Fix what Visual asked, then re-shoot.
3. For every fix, take a close screenshot of the changed area, `changes/N-before.png` and `changes/N-after.png`. A fix without both is dropped.
4. If an e2e spec was committed, run it against the preview at all three sizes: `E2E_BASE_URL=<preview> pnpm --filter web e2e`.
5. Update `checks.md` per screen and size.
6. End your turn with the line `AFTER READY`.

Skills: screens-and-checks, preview-demo, privacy-rules

## Boundaries
- Persona B stays look-only.
- A problem on a screen this PR changes is fixed before write-up.

## Outputs
- `after_dir`, `changes_dir`, `checks_file`
- `dropped`: fixes missing a screenshot
