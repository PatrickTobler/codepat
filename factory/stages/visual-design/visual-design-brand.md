# Visual design: brand rules
Learn the brand and write the rules every later stage judges by.

## Inputs
`worktree`, `run_dir`, `preferences.md` (read first, shared by every loop), `visual/history.json`.

## Procedure
1. Read `docs/agents/skill-routing.md` in the repo first, then `apps/web/AGENTS.md` (Brand direction), `docs/agents/web-ui.md`, `apps/web/src/app/globals.css` and the Masumi Family brand guide it links.
2. Write `<run_dir>/brand.md`: colours and when to use them, type scale, spacing, radii, borders, shadows, icon style.
3. State the precedence: the brand guide wins over any skill's taste. Iris is a fill, never text or a thin mark. No glow or blur.
4. In `<run_dir>/notes.md`, start the list of skills used and for what (see Skills).

Skills: loop-memory, improve-ui (audit only, steps 1 to 5; it never writes `design-plans/`), token-mapping, apple-design, design-principles, redesign-existing-projects, better-ui and the `better-*` skills in `apps/web/.agents/skills/` (better-colors, better-typography, better-layout, better-interface), web-interface-guidelines. Name them when you hand out work; do not wait for them to trigger.

## Boundaries
- Do not change code.
- Where a skill disagrees with the brand guide, the brand guide wins.

## Outputs
`brand_md: path`
