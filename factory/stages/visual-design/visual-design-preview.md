# Visual design: preview PR
Open a PR that triggers a mainnet preview of the unchanged app.

## Inputs
`worktree`, `branch`, `run_dir`.

## Procedure
1. Previews only build when a PR touches `apps/` or `packages/`. Commit a marker `apps/web/.visual-baseline` with message `chore(web): visual baseline marker`. Push.
2. Open a ready PR with label `user experience`. Title: a Conventional Commit subject that matches the primary commit.
3. Comment `/deploy mainnet`. A new PR's first deploy creates a fresh Neon copy of production, and `--reset-db` fails there, so do not use it.
4. The preview is ready when all hold: the `Preview deploy` run for your comment succeeds; the Vercel bot shows web and core Ready after your comment; `<preview>/signin` returns 200. Take the host from the Vercel comment.

Skills: preview-demo, diagnosing-bugs (for a failing preview, before changing code), resolving-merge-conflicts, steward (watching PR checks)

## Boundaries
- Never use Patrick's account or touch the database directly.
- The marker is removed in the build stage.

## Outputs
`pr: number`, `preview: url`, `preview_ready: yes | no`
