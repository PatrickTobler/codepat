---
name: herdr-delegation
description: How the coordinator starts builder and reviewer agents in Herdr tabs, attaches them to the task, picks Codex or Claude with codex-limit, and cleans up. Use when a stage delegates work to another agent.
---

# Herdr delegation

The coordinator (CodePat) prepares, delegates through Herdr, keeps the panes attached to the task, uploads files and posts comments. It never does the build, design, ideation or review work itself.

## Start an agent

New Herdr tab inside the run's worktree, one tab per agent:
```
herdr tab create --workspace <your workspace> --cwd <worktree> --label <id>-builder --no-focus
herdr agent start <id>-builder --kind claude --pane <pane> -- --permission-mode bypassPermissions --model opus
herdr agent prompt <id>-builder "<instructions>"
codepat task-runtime attach --kind herdr --id <pane> --role builder
```
- Reviewers: same steps, role `reviewer`.
- Codex: `--kind codex -- -s danger-full-access -a never`.
- Claude: `--kind claude -- --permission-mode bypassPermissions --model opus`.
- Inspect the agent's first screen before prompting.
- Hand the agent the whole runbook text, identifier, branch, worktree and run directory. Name the skills it must use.

## Codex or Claude

Run `codex-limit` before starting a Codex agent. Exit 0: use Codex. Exit 1: Codex is near its weekly limit, so use Claude in its own new tab, never the builder's session. Wherever a stage says Codex for these roles, it means whichever agent you started.

If Claude is out of usage, use Codex as builder and say so in the final comment.

## Cleanup

Retire each reviewer once it approves. Close every tab you opened when done; close only tabs you created. Keep the worktree until merge or close, then remove it.

## Per loop

- feature-lab: Codex also acts as the critic (scores ideas, writes `critique.md`, changes nothing, retired right after). Critic and Standards reviewer follow the `codex-limit` rule. Builder label `<id>-builder`.
- visual: the builder is called the designer, label `<id>-designer`, role `builder`. The Visual reviewer also does the Direction review of the ideas, then the Visual review of the shots (same Claude reviewer).
- onboarding-ux, app-ux: builder label `<id>-builder`.
- app-ux: the daily planning task only plans and starts area tasks; it never builds, reviews or audits.
