# Critique
A sceptical product reviewer scores the 8 ideas.

Skills: herdr-delegation

## Inputs
`ideas_file`, `run_dir`, `worktree`.

## Procedure
1. The coordinator runs `codex-limit`. Exit 0: start Codex. Exit 1: start Claude (`--kind claude -- --permission-mode bypassPermissions --model opus`). Use a new tab, never the builder's session. Attach it with role `reviewer`.
2. For each idea, score 1-5: user value, novelty, fit with Sokosumi, and whether a small version can be built and demoed today.
3. Write `critique.md`: the four scores and one line on the biggest weakness, per idea.
4. Hand `critique.md` to the builder. Retire the critic and close its tab.

## Boundaries
- Change nothing except `critique.md`.
- Do not pick the winner; the builder does.

## Outputs
- `critique_file`: path to `critique.md`.
