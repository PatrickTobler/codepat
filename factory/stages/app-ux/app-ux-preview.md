# App UX: preview
Open the PR with a marker commit and get a mainnet preview ready.

## Inputs
- `branch`, `worktree`, `identifier`

## Procedure
1. Previews only build when a PR touches `apps/` or `packages/`. Commit a marker `apps/web/.app-ux-baseline` with message `chore(web): app ux baseline marker`, and push.
2. Open a ready PR with label `user experience`. Title: a Conventional Commit subject that matches the primary commit.
3. Comment `/deploy mainnet`. A new PR's first deploy creates a fresh Neon copy of production; `--reset-db` fails there.
4. The preview is ready when all hold: the `Preview deploy` run for your comment succeeds; the Vercel bot shows web and core Ready after your comment; `<preview>/signin` returns 200. Take the host from the Vercel comment.

Skills: preview-demo, privacy-rules

## Boundaries
- The preview holds a copy of real production data and the repo is public. Put nothing from it into the PR or commits.
- Never write to the database directly.

## Outputs
- `pr`: PR number
- `preview_url`
- `preview_ready: true | false`
