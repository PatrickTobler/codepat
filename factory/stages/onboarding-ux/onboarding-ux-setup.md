# Setup
Prepare the run: identifier, branch, worktree, run directory, past findings. Then start the builder.

Skills: loop-memory, herdr-delegation

## Inputs
- `task`: the Sokosumi task (identifier such as SOKD-130). Re-read this description if you lose context.
- The runbook goal: sign up as a brand-new user and go through the whole onboarding like a real person. Find (a) anything broken and (b) UX improvements. Ship the top 1-3 fixes as one PR, prove each fix with screenshots, then wait for Patrick to reply merge or delete.

## Procedure
1. Get the identifier from `codepat task-status`. Branch: `<identifier lowercased>-onboarding-ux`.
2. Create the worktree: `git -C ~/workspaces/sokosumi fetch origin main && git -C ~/workspaces/sokosumi worktree add ~/workspaces/sokosumi-ux/<identifier> -b <branch> origin/main`.
3. Create the run directory `~/.local/share/codepat/loops/onboarding-ux/<YYYY-MM-DD>-<identifier>/`.
4. Read the ledger `~/.local/share/codepat/loops/onboarding-ux/ledger.md`, Patrick's rules in `~/.local/share/codepat/loops/preferences.md`, and the bodies of open PRs whose branch ends in `-onboarding-ux`. Do not redo those findings.
5. Start the builder in a new Herdr tab inside the worktree, label `<id>-builder`, Claude with `--permission-mode bypassPermissions --model opus`. Attach it with role `builder`. Hand it this runbook, the identifier, branch, worktree and run directory.
6. If Claude is out of usage, use Codex as builder and say so in the final comment.
7. Report RUNNING and end the turn.

## Boundaries
- Never do the build or review work yourself.
- Do not repeat the backlog gate; it ran before this runbook.
- Never ask Patrick to pick "1 or 2" about runbook mechanics. Decide and note it in the report.

## Outputs
- `identifier`, `branch`, `worktree`, `run_dir`
- `known_findings`: ledger and open-PR findings the builder must skip
