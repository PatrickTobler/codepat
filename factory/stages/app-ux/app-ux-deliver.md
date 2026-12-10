# App UX: deliver
Verify, upload, post the deliverable comments, hand off to Patrick.

## Inputs
- `result_file`, `drafts_dir`, `pr`, `preview_url`, `report_file`, review files and round counts

## Procedure
1. Verify `result.json` against the PR, the diff and the files.
2. Upload `report.md` and every image the drafts reference with `codepat task-upload`. Record the URLs in `uploaded-files.json`.
3. Swap placeholders for URLs. Post one comment at a time with `codepat task-report RUNNING --file ...`: all `steps/`, then all `changes/`, then all `proposals/`. These comments are this loop's deliverable; the usual length and repetition rules do not apply. Post no other progress comments.
4. Update the PR body in the layout from AGENTS.md's PRs and decisions: title, one line, the preview, a Before | After table with each change's images, the rest folded in details.
5. Post `task-report INPUT_REQUIRED`: title, one line, PR link and preview, Before | After table of the fixes, one link to an uploaded `details.md` (broken items, the report, a review note: who did Standards, Spec and Visual, after how many rounds). End with `Reply **merge** or **delete**.`
6. Retire the builder and reviewer agents. Close only tabs you created. Keep the worktree.
7. After a feedback round, post only changed steps and changes, with "(updated)" after the title.

Skills: pr-writeup, privacy-rules, herdr-delegation

## Boundaries
- PR body and commits show only persona A images, or checked close-ups with no real names, emails, chats or customer data. Otherwise write "Screenshots in the Sokosumi task".
- Do not merge or close without Patrick's reply.

## Outputs
- `reply: merge | delete | feedback` (gate `handoff`)
- `feedback`: Patrick's words
