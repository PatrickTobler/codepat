# Write-up
Mock the next improvements and draft every comment.

Skills: pr-writeup, screens-and-checks, loop-memory

## Inputs
`report`, `proposals_pool`, `before_dir`, `after_dir`, `changes_dir`, `dropped`, `pr`, `preview`.

## Procedure
1. Use the `stageshow` skill to mock the top 2 improvements not implemented, as stills in `proposals/N.png`.
2. Write drafts using `<<path>>` placeholders for images. Each draft is under 900 characters, text first, images last.
3. `steps/NN-<slug>.md`, one per screen of the final flow: `**Step N of M: <title>**`, what happens, `Issues:` (or "none"), then the joined `Before:` image. On steps this PR changes add `Fixed in this PR:` and the joined `After:` image.
4. `changes/N.md`, one per fix: `**Change N of K: <title>**`, what was wrong, what changed, why, then `Before:` and `After:` close-ups.
5. `proposals/N.md`, one per mock: `**Proposal N: <title>**`, the problem, the idea, then the image.
6. Write `result.json`: PR, preview, fixes, dropped, broken findings, blocker.
7. Append today's findings to the ledger.
8. End your turn with the line `DONE`.

## Boundaries
- No draft over 900 characters.
- Do not post comments; the foreman does.

## Outputs
`drafts_dir`, `result_json`, `ledger_updated: true`
