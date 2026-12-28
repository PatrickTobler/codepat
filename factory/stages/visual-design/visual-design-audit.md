# Visual design: audit and ideas
Audit the screens as a designer, write 6 to 8 ideas, pick 3.

## Inputs
`brand.md`, `before/`, repo code behind the screens, `visual/history.json`, `preferences.md`, and on a re-pick the Direction review file.

## Procedure
1. Look at the screenshots and the code behind them. Write `<run_dir>/audit.md`, per screen: what looks off and which rule in `brand.md` or which skill says so. Look for: uneven spacing and alignment, too many font sizes or weights, weak hierarchy, colours or radii off the tokens, hard-coded values, mixed icon sizes or styles, crowded or decorated cards, doubled borders and shadows, generic AI-looking patterns, dark mode that looks like an afterthought, anything unlike the rest of Sokosumi.
2. Write `<run_dir>/ideas.md`: 6 to 8 visual improvements, ranked by how much better the app looks for the effort. Each has id `<screen>/<short-slug>`, screen, before image, what changes and why, rule served, files touched, size of change.
3. An idea is visual only: spacing, alignment, type, colour, radii, borders, shadows, icons, density, empty-state look, dark mode, motion. Copy only where shorter text fixes the layout.
4. An idea is small and safe: no new dependencies, no schema or API changes, no changed behaviour. Shared components are fine when the change is visual and every screen that uses them is shot.
5. An idea is not `in-pr`, `merged` or `rejected` in `visual/history.json` and not against a rule in `preferences.md`.
6. Pick 3. Note skills used in `notes.md`. End the turn with `IDEAS READY`.

Skills: improve-ui, token-mapping, apple-design, design-principles, redesign-existing-projects, better-ui

## Boundaries
- Brand guide beats any skill's taste.
- Do not fix bugs; list them as findings.
- Do not build before approval.

## Outputs
`audit_md`, `ideas_md`, `picks: 3 idea ids`, `status: IDEAS READY`
