# Visual design: write-up
Mock up two unbuilt ideas, write the comment drafts, update memory.

## Inputs
`changes/`, `after/`, `ideas.md`, `checks.md`, `pr`, `preview`, `dropped`, on feedback the list of changed changes.

## Procedure
1. Use the stageshow skill to mock up the 2 best ideas you did not build as stills at `proposals/N.png`.
2. Write drafts with `<<path>>` placeholders for images, each under 900 characters, text first and images last.
3. `changes/N.md`, one per change: `**Change N of 3: <title>**`, what looked wrong, what changed, which rule it serves. Then a two-column `Before | After` table with the close-ups, then the joined after image of the whole screen.
4. `proposals/N.md`, one per mock: `**Idea for next time: <title>**`, the problem, the idea, then the image.
5. `result.json`: PR, preview, changes, dropped, findings outside this loop's scope.
6. Update `visual/history.json`: the run, the screens and their date, and every idea with its status (`in-pr` for the 3 built, otherwise `open`).
7. In `notes.md` list skills used for what. End the turn with `DONE`.

Skills: pr-writeup, stageshow, loop-memory, privacy-rules

## Boundaries
- Do not post anything. The foreman posts.
- Never quote real user content.
- After feedback, write drafts only for changes that changed, with "(updated)" after the title.

## Outputs
`drafts: changes/N.md, proposals/N.md`, `result_json`, `status: DONE`
