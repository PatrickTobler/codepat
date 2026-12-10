# Preview
Open a baseline PR and wait for a working mainnet preview.

Skills: preview-demo, loop-memory

## Inputs
`identifier`, `branch`, `worktree`, `run_dir`.

## Procedure
1. Previews only build when a PR touches `apps/` or `packages/`. Commit a marker `apps/web/.onboarding-ux-baseline` with message `chore(web): onboarding ux baseline marker`. Push.
2. Open a ready PR with label `user experience`. Title: a Conventional Commit subject that matches the primary commit.
3. Comment `/deploy mainnet`. A new PR's first deploy creates a fresh Neon clone of mainnet, so `--reset-db` fails there.
4. Wait until all hold: the `Preview deploy` run for your comment succeeded; the Vercel bot shows web and core Ready after your comment; `<preview>/signup` returns 200. Take the host from the Vercel comment.

## Boundaries
- Do not use `--reset-db` on the first deploy.
- Do not start the walkthrough before the preview is ready.

## Outputs
- `pr`: PR number
- `preview`: preview host
- `preview_ready: true | false`
