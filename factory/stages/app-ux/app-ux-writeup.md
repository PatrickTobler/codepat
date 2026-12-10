# App UX: write-up
Mock the top proposals, draft the comments, update memory.

## Inputs
- `report_file`, `fixes`, `dropped`, `before_dir`, `after_dir`, `changes_dir`, `pr`, `preview_url`

## Procedure
1. Use the `stageshow` skill to mock up the top 2 improvements not implemented, as stills in `proposals/N.png`.
2. Write comment drafts with `<<path>>` placeholders for images, each under 900 characters, text first, images last:
   - `steps/NN-<slug>.md`, one per screen walked, at most 14: `**Step N of M (new user|Patrick): <title>**`, what happens, `Issues:` (or "none"), then the joined image. On steps this PR changes add `Fixed in this PR:` and the joined `After:` image.
   - `changes/N.md`, one per fix: `**Change N of K: <title>**`, what was wrong, what changed, why, then the `Before:` and `After:` close-ups.
   - `proposals/N.md`, one per mock: `**Proposal N: <title>**`, the problem, the idea, the image.
   - `result.json`: PR, preview, fixes, dropped, broken findings, blocker.
3. Update the area file: append the audit (`date`, `task`, `sha` of origin/main used, `lens`, `pr`). Add or update every finding with its status: `in-pr` for this PR's fixes, otherwise `open`.
4. Write `notes.md` listing skills used and for what.
5. End your turn with the line `DONE`.

Skills: pr-writeup, loop-memory, privacy-rules

## Boundaries
- Never quote real user content.
- Persona B images go only into the Sokosumi task.

## Outputs
- `drafts_dir`, `result_file`
