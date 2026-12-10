# Ideas
The builder learns the product and invents 8 ideas.

Skills: loop-memory

## Inputs
`identifier`, `worktree`, `run_dir`, `requested_idea`, `skip_list`.

## Procedure
1. Read `preferences.md`, `features/ideas.json`, `app-ux/areas/<area>.json` (read only), `README.md`, `docs/` (start with `docs/agents/domain.md` and `docs/features/`).
2. If an idea is `requested`, claim the oldest now: set it to `built` with your task id, commit, and end with `claimed`. Skip to the build stage.
3. Write `ideas.md` with 8 ideas. Each has: title; the user and moment it's for; what they can do afterwards that they can't today; areas touched; the smallest version that is already useful.
4. Spread them:
   - at least 2 connect areas that don't link today (check `links` in the area files);
   - at least 2 turn a repeated manual task into one step;
   - at least 1 makes a new user's first day better;
   - at least 1 is for teams and organizations;
   - at least 1 is simply delightful.
5. Skip anything already in `ideas.json` (any status), already in the app, in an open PR, or against `preferences.md`.
6. Use only the app's own building blocks: no new third-party services, paid APIs, secrets, environment variables or dependencies.
7. End your turn with `IDEAS READY`.

## Boundaries
- Do not pick an idea yet. Do not write `ideas.json` yet.
- Never write `app-ux/areas/`.

## Outputs
- `outcome: ideas_ready | claimed`
- `ideas_file`: path to `ideas.md`.
