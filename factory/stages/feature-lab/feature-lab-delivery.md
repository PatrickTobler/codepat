# Delivery
Post the demo and wait for Patrick.

Skills: pr-writeup, merge-procedure, herdr-delegation, privacy-rules

## Inputs
`result_file`, drafts, `demo/`, review files, `approved`.

## Procedure
1. Verify `result.json` against the PR, the diff and the files.
2. Upload every referenced image with `codepat task-upload`. Record URLs in `uploaded-files.json`.
3. Swap placeholders for URLs. Post one comment at a time with `codepat task-report RUNNING --file ...`: `pitch.md`, all `steps/`, `next.md`. These are the deliverable; normal comment length rules don't apply. Post no other progress comments.
4. Update the PR body per AGENTS.md "PRs and decisions": title, pitch as one line, how to try it on the preview, a Before | After table (Before is the screen the feature appears on, After is the feature in use, persona A only), migration note and test results folded in details.
5. Gate `handoff`: post `task-report INPUT_REQUIRED`: title, one line on the feature, PR link and preview, the Before | After table, one link to an uploaded `details.md` with a review note (who did Standards, Spec and Visual, after how many rounds). End with: `Reply **merge**, **delete** or **park**. To pick the next run's idea, reply **next: <idea id>**.`
6. If not approved, recommend a smaller version (say what it drops), park or delete.
7. Classify the reply. For `next: <idea id>`, set that idea to `requested` and treat the rest as feedback.
8. Retire agents. Close only tabs you created. Keep the worktree.

## Boundaries
- Never ask Patrick about runbook mechanics.
- Report INPUT_REQUIRED, not FAILED, when the run needs his choice.

## Outputs
- `reply: merge | delete | park | smaller_version | feedback | next_only`
