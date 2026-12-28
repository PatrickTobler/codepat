# Setup
Prepare the branch, worktree and run directory, then hand over to the builder.

Skills: herdr-delegation, loop-memory

## Inputs
- `identifier`, `requested_idea`, `skip_list` from the pre-work check.

## Procedure
1. Branch name: `<identifier lowercased>-feature`.
2. `git -C ~/workspaces/sokosumi fetch origin main && git -C ~/workspaces/sokosumi worktree add ~/workspaces/sokosumi-ux/<identifier> -b <branch> origin/main`, then `pnpm install` in it.
3. Create the run directory `~/.local/share/codepat/loops/features/runs/<YYYY-MM-DD>-<identifier>/`.
4. Start the builder in a new Herdr tab inside the worktree (label `<id>-builder`, Claude, `--permission-mode bypassPermissions --model opus`). Attach it with role `builder`. Hand it the runbook, identifier, branch, worktree and run directory. If Claude is out of usage, use Codex as builder and say so in the final comment.
5. Report RUNNING and end the turn.

## Boundaries
- You are the coordinator: never do ideation, build or review work yourself.
- Keep the worktree until the idea is merged or closed.
- Close only the tabs you open.

## Outputs
- `branch`, `worktree`, `run_dir`: the values created.
- `builder`: the pane id of the builder.
