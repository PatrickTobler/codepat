# App UX: setup
Prepare the branch, worktree and run directory for one area task.

## Inputs
- `area`, `lens`, `routes`, `date`: from the task header.
- `task`: identifier from `codepat task-status`.

## Procedure
1. Read `codepat task-status` for the identifier. Branch: `<identifier lowercased>-app-ux-<area>`.
2. Create the worktree: `git -C ~/workspaces/sokosumi fetch origin main && git -C ~/workspaces/sokosumi worktree add ~/workspaces/sokosumi-ux/<identifier> -b <branch> origin/main`.
3. Create the run directory `~/.local/share/codepat/loops/app-ux/runs/<YYYY-MM-DD>-<identifier>/`.
4. Start the builder in a new Herdr tab inside the worktree (label `<id>-builder`, Claude, `--permission-mode bypassPermissions --model opus`). Give it the area, lens, routes, identifier, branch, worktree and run directory. Attach it with role `builder`. Inspect its first screen before prompting. If Claude is out of usage, use Codex as builder and say so in the final comment.
5. Report RUNNING.

Skills: herdr-delegation, loop-memory

## Boundaries
- You coordinate only. Never do build or review work yourself.
- Keep Herdr panes attached to this task.

## Outputs
- `identifier`, `branch`, `worktree`, `run_dir`
- `builder_pane`
