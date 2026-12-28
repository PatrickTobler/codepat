# Loop hygiene
Clean up what the loops leave on this Mac. Run it yourself: no agents, no code or PR changes.

Skills: final-report

## Procedure
1. `git -C ~/workspaces/sokosumi fetch -q origin`.
2. `node ~/.local/share/codepat/current/scripts/loop-hygiene.ts ~/workspaces/sokosumi ~/.local/share/codepat/loops --apply`. It prints JSON with `done` and `attention`. For loop branches only (`sokd-<n>-onboarding-ux`, `-app-ux-<area>`, `-feature`) it removes worktrees, local branches and idle Herdr tabs of merged or closed PRs (skipping any with uncommitted work, commits not in the PR, or a working agent), marks findings and ideas merged or rejected, deletes run folders 14 days after their PR closed, commits the loop memory, and lists open loop PRs that conflict with main or wait 3+ days.
3. If the script fails, report FAILED with the error. Do not clean up by hand.
4. Report COMPLETED as a short `final-report` card without table: `**Loop hygiene · <date>: cleaned <n>**`, then the `attention` items as bullets, unchanged. Nothing to attend: "Nothing needs you."

## Boundaries
Never merge, close, rebase, push to or comment on any PR. Never touch branches, worktrees or tabs that are not the loops'. Never delete Neon branches or Vercel settings.

## Outputs
- `cleaned`: count
- `attention`: list
