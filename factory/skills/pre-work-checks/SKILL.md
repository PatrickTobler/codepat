---
name: pre-work-checks
description: Before starting any new Sokosumi work, search open and merged PRs, ideas.json and open tasks for the same or overlapping change, and report match or no match. Use at the start of every loop run or new task.
---

# Pre-work checks

Run before any new work (idea, fix, visual change). Do not build anything until you have reported.

1. **PRs.** Open and merged, last 30 days:
   - `gh pr list -R masumi-network/sokosumi --state open --limit 200 --json number,title,headRefName`
   - `gh pr list -R masumi-network/sokosumi --state merged --search "merged:>=<date 30 days ago>" --limit 200 --json number,title`
   Also read bodies of open PRs whose branch ends in `-onboarding-ux`, `-visual`, `-feature` or `-app-ux-*`.
2. **Ideas.** `~/.local/share/codepat/loops/features/ideas.json`, any status (other runs add to it during the day). Also `visual/history.json`, `onboarding-ux/ledger.md` and the area file for findings that are `in-pr`, `merged` or `rejected`.
3. **Open tasks.** Open Sokosumi tasks (`sokosumi-tasks` skill) for the same or overlapping change.
4. **Preferences.** Check `~/.local/share/codepat/loops/preferences.md`: anything against a rule is a match.

## Report

One of:
- `no match`: list what you searched (counts per source).
- `match`: the source (PR number, idea id, task id, finding id), its status, and why it overlaps. Then drop or narrow the work. Do not repeat it unless the code behind a rejected or merged finding changed since; say so if so.

Output: `pre_work: match | no_match`.
