---
name: pr-writeup
description: Layout of the write-up drafts, task comments, PR body and the final INPUT_REQUIRED report for the Sokosumi loops, including delivery order and upload steps. Use when writing or delivering results.
---

# Write-up and delivery

## Drafts (builder)

Comment drafts use `<<path>>` placeholders for images. Each is under 900 characters, text first, images last. Mock-ups of unbuilt proposals use the `stageshow` skill, rendered as stills to `proposals/N.png`. Also write `result.json`, and end the turn with `DONE`.

Draft types:
- `steps/NN-<slug>.md`: `**Step N of M: <title>**`, what happens or what the user does and sees, `Issues:` (or "none"), then the joined image. On steps this PR changes add `Fixed in this PR:` and the joined `After:` image.
- `changes/N.md`: `**Change N of K: <title>**`, what was wrong, what changed, why. Then `Before:` and `After:` close-ups.
- `proposals/N.md`: `**Proposal N: <title>**`, the problem, the idea, then the image.

## Delivery (coordinator)

1. Verify `result.json` against the PR, the diff and the files.
2. Upload every image the drafts reference (and `report.md` / `details.md`) with `codepat task-upload`; record the URLs in `uploaded-files.json`.
3. Swap placeholders for the URLs. Post one comment at a time with `codepat task-report RUNNING --file ...`. These comments are the loop's deliverable; the usual comment length and repetition rules do not apply. Post no other progress comments; the RUNNING status already shows work is going on.
4. Update the PR body in the layout from AGENTS.md's PRs and decisions: title, one line, the preview, a Before | After table, the rest folded in `<details>`. Follow `privacy-rules`.
5. Post the `final-report` card as `task-report INPUT_REQUIRED` (it overrides the layout below): title, one line, PR link and preview, the Before | After table, then one link to an uploaded `details.md` with the review note (who did each review and after how many rounds, for example "Standards (Codex) approved after 2 rounds; Spec and Visual (Claude) approved"). End with the loop's reply line.
6. Retire agents, close only tabs you created, keep the worktree.

Test evidence in the PR includes the `react-doctor` score and the evals line from `evals-policy`.

## Per loop

- feature-lab: post order `pitch.md`, `steps/` (at most 8), `next.md`. Layouts:
  - `pitch.md`: `**New feature: <title>**`, who it is for, the problem, what they can do now, why worth having, what it deliberately does not do yet.
  - `next.md`: `**Follow-ups and other ideas**`, 2 to 3 next steps for this feature, then runner-up ideas as a short numbered list (title, one line, `ideas.json` id).
  - `result.json`: PR, preview, head sha, migration yes/no, idea id, blockers.
  - PR body: the pitch as the one line, how to try it on the preview, Before | After (Before is the screen the feature appears on, After is the feature in use, persona A only), migration note and test results folded.
  - Final line: `Reply **merge**, **delete** or **park**. To pick the next run's idea, reply **next: <idea id>**.`
  - A small additive migration is allowed only if the feature cannot work without it: say so first in the PR body and add the `run migration` label.
  - Not approved case: start `pitch.md` with "Not approved:", the blocker in one line and a link to the last review file.
- onboarding-ux: post order `steps/`, `changes/`, `proposals/`. Also upload `report.md`. Steps have `Before:` (and `After:` on changed steps). `result.json`: PR, preview, fixes, dropped, broken findings, blocker. `details.md` holds the broken items, the report and the review note. Mark the PR ready for review. Final line: `Reply **merge** or **delete**.`
- app-ux: post order `steps/` (one per screen walked, at most 14, titled `**Step N of M (new user|Patrick): <title>**`), `changes/`, `proposals/`. Upload `report.md`. Findings have stable ids `<area>/<route>/<short-slug>`. Final line: `Reply **merge** or **delete**.` The planning task's single comment is a table of the 3 areas (lens, why, link to each area task from `task-create`'s `url`) plus the areas that came next.
- visual: post order `changes/` then `proposals/`. `changes/N.md` is `**Change N of 3: <title>**`, then a two-column `Before | After` table of close-ups, then the joined after image of the whole screen. `proposals/N.md` is `**Idea for next time: <title>**`. Upload `details.md` (audit summary, other ideas, checks, review note naming Direction, Standards and Visual). One table row per change. Final line: `Reply **merge**, **delete**, or **drop N** to remove one change.`
