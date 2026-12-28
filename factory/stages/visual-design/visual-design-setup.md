# Visual design: setup
Prepare one daily run: memory snapshot, branch, worktree, run directory, then start the designer.

Goal of the loop: each day, look at a few Sokosumi screens purely as a designer and ship 3 small visual improvements in one PR (cleaner, calmer, more consistent, more on brand), proven with before and after screenshots. It is about how Sokosumi looks, not how it works.

## Inputs
- `task`: output of `codepat task-status` (identifier).
- This scope's stage files. If you lose context, re-read them and run `codepat task-status`.

## Procedure
1. Snapshot memory: `git -C ~/.local/share/codepat/loops add -A && git -C ~/.local/share/codepat/loops commit -qm "snapshot <YYYY-MM-DD> visual"`. Skip if nothing changed.
2. Take the identifier. Branch: `<identifier lowercased>-visual`.
3. Worktree: `git -C ~/workspaces/sokosumi fetch origin main && git -C ~/workspaces/sokosumi worktree add ~/workspaces/sokosumi-ux/<identifier> -b <branch> origin/main`.
4. Run directory: `~/.local/share/codepat/loops/visual/runs/<YYYY-MM-DD>-<identifier>/`.
5. Start the designer (Claude, opus) in a new Herdr tab inside the worktree, label `<identifier>-designer`. Give it the identifier, branch, worktree, run directory and the stage files. Attach the pane with role `builder`.
6. Report RUNNING and end the turn.

Skills: loop-memory, herdr-delegation

## Boundaries
- Never do the design, build or review work yourself. You prepare, delegate, keep Herdr panes attached to the task, upload files and post comments.
- If Claude is out of usage, use Codex as designer and say so in the final comment.
- Do not repeat the backlog gate; it ran before this stage.
- Never ask Patrick to pick "1 or 2" about runbook mechanics. Decide and note it in the report.
- No bug fixes, features, flow or behaviour changes in this loop. Bugs the designer notices go in the report as findings.

## Outputs
`identifier`, `branch`, `worktree`, `run_dir`, `designer_pane`; `status: running`
