# Write-up
Draft the comments Patrick reads.

Skills: pr-writeup, privacy-rules, loop-memory

## Inputs
`pr`, `preview`, `head_sha`, `idea_id`, `demo/`, `checks.md`, review files, `approved: yes | no`.

## Procedure
1. Write drafts with `<<path>>` placeholders for images. Each under 900 characters, text first, images last.
2. `pitch.md`: `**New feature: <title>**`, who it's for, the problem, what they can do now, why it's worth having, what it deliberately doesn't do yet.
3. `steps/NN-<slug>.md`, at most 8: `**Step N of M: <title>**`, what the user does and sees, then the joined image.
4. `next.md`: `**Follow-ups and other ideas**`, 2-3 next steps for this feature, then runner-up ideas as a short numbered list (title, one line, `ideas.json` id).
5. `result.json`: PR, preview, head sha, migration yes/no, idea id, blockers.
6. Set the idea's `pr` in `ideas.json`.
7. If `approved: no`, start `pitch.md` with "Not approved:", the blocker in one line, and a link to the last review file.
8. End with `DONE`.

## Boundaries
- Persona A images only in the PR; persona B only in the task.
- Never quote real user content.
- Evals: follow evals-policy; otherwise write "No Soko Bot or Cuso behaviour change; no evals run."

## Outputs
- `result_file`: path to `result.json`.
- `approved: yes | no`
