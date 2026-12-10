# Visual design: delivery
Verify, upload, post, and wait for Patrick.

## Inputs
`result.json`, `drafts`, `pr`, `preview`, review files, `uploaded-files.json` (when it exists).

## Procedure
1. Verify `result.json` against the PR, the diff and the files.
2. Upload every image the drafts reference and a `details.md` with `codepat task-upload`. `details.md` holds the audit summary, the other ideas, checks, and a review note: who did Direction, Standards and Visual, after how many rounds. Record URLs in `uploaded-files.json`.
3. Swap placeholders for URLs. Post one comment at a time with `codepat task-report RUNNING --file …`: all `changes/` first, then all `proposals/`. These comments are the deliverable; the usual comment length and repetition rules do not apply. Post no other progress comments.
4. Update the PR body in the layout from AGENTS.md's PRs and decisions: title, one line, the preview, a Before | After table with one row per change, the rest folded in details.
5. Post `task-report INPUT_REQUIRED`, same layout: title, one line on what looks better, PR link and preview, Before | After table, link to `details.md`. End with `Reply **merge**, **delete**, or **drop N** to remove one change.`
6. Retire the designer and reviewer agents. Close only the tabs you created. Keep the worktree. If Codex was designer, say so.

Skills: pr-writeup, privacy-rules, herdr-delegation, loop-memory

## Boundaries
- Only the foreman talks to Patrick.
- Every posted image is checked for real names, emails, chats or customer data.

## Outputs
Gate `handoff` waits for Patrick's reply. `reply: merge | delete | drop N | feedback`
