# Delivery: handoff
Update the PR, ask Patrick for merge or delete, and retire the agents.

Skills: final-report, pr-writeup, herdr-delegation, merge-procedure

## Inputs
`uploaded_files`, `pr`, `preview`, `result_json`, review notes (who did Standards, Spec, Visual, rounds), `blocker`.

## Procedure
1. Update the PR body in the layout from AGENTS.md's "PRs and decisions": title, one line, the preview, a Before | After table with each change's images, the rest folded in details. Then mark the PR ready for review.
2. Post the report card from the `final-report` skill as `task-report INPUT_REQUIRED`. `details.md` holds the broken items, the report and the review note.
3. Retire the builder and reviewer agents. Close only the tabs you created. Keep the worktree.
4. Gate `handoff`: wait for Patrick.

## Boundaries
- Do not close tabs you did not create.
- Do not remove the worktree yet.

## Outputs
`reply: merge | delete | feedback` (feedback = anything else), `feedback_text`
