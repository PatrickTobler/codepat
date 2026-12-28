# App UX: plan
Daily planner. Pick the 3 areas of the Sokosumi app that most need a look and start one area-audit task per area. Never build, review or audit.

## Inputs
- `date`: today, `YYYY-MM-DD`.
- `task`: this task's identifier and projectId.

## Procedure
1. Snapshot yesterday's memory: `git -C ~/.local/share/codepat/loops add -A && git -C ~/.local/share/codepat/loops commit -qm "snapshot <YYYY-MM-DD>"`. Skip if nothing changed.
2. Run `git -C ~/workspaces/sokosumi fetch origin main`, then `node ~/.local/share/codepat/current/scripts/ux-map.ts plan ~/workspaces/sokosumi ~/.local/share/codepat/loops 3`. It adds new routes to the map, skips areas with a PR still open, and prints today's 3 areas with a lens each. The ranking and its reasons live in `app-ux/plan-<date>.json`.
3. For each area, write a description file: a header with the area, the lens, the routes, the score reason, the date and this task's identifier. The area task then runs this scope from `app-ux-setup`.
4. Create each task: `codepat task-create --distinct --project <this task's projectId> --name "App UX: <area>, <YYYY-MM-DD>" --description-file <file>`. Keep the `url` it returns.
5. Report COMPLETED with one short comment: a table of the 3 areas (lens, why, link to each area task from `url`) and the areas that came next.

Skills: loop-memory

## Boundaries
- Do not build, review, audit or open PRs.
- Write only the plan file and the description files.

## Outputs
- `areas`: the 3 areas, each with lens, routes, score reason, task url.
- `result: planned | none_due`
