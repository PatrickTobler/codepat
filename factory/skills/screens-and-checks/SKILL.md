---
name: screens-and-checks
description: Screenshot sizes, file naming, joining, dark mode, and the layout, console, network, accessibility and e2e checks for every screen a PR shows. Use when taking before, after or demo screens.
---

# Screens and checks

## Screenshots

Take every screenshot at three sizes with the chrome-devtools `emulate` tool's `viewport` (viewport only, not full page):
- phone `375x812x2,mobile,touch`
- tablet `768x1024x2,mobile,touch`
- desktop `1440x900x1`

Save as `<name>-phone.png`, `<name>-tablet.png`, `<name>-desktop.png`, then join:
`node ~/.local/share/codepat/current/scripts/viewports.ts <name>.png <name>-phone.png <name>-tablet.png <name>-desktop.png`

Step comments use the joined image. Before and after close-ups of a change stay single images: `changes/N-before.png`, `changes/N-after.png`. A change or fix without both close-ups is dropped.

Dark mode: `emulate` with `colorScheme: dark`. Take the main screen once in dark mode.

Behave like a real user in the browser: click and type only, no URL jumps, no JavaScript form filling, no test-auth shortcuts.

## Checks

On every screen you show, at each size:
- **Layout:** pass the function in `~/.local/share/codepat/current/scripts/ux-checks.js` to `evaluate_script`. It only reads the page: horizontal scroll, things sticking out, tap targets under 24 px, controls without a name, images without alt, text cut off.
- **Console and network:** errors and failed requests (`list_console_messages`, `list_network_requests`).
- **Accessibility:** `lighthouse_audit` with `mode: snapshot` and `device: mobile`, once per screen at phone size. Record the accessibility score and failing accessibility audits.

Record results per screen and size in `checks.md`. A problem on a screen this PR adds or changes is fixed before the write-up. Problems that were already there are findings, not blockers.

## E2E

If `apps/web/e2e/` exists, write the persona A happy path you demoed as a Playwright spec there (no real data), run it against the preview at all three sizes with `E2E_BASE_URL=<preview> pnpm --filter web e2e`, and commit it with the PR.

## Per loop

- feature-lab: shots go to `demo/<persona>-NN-<slug>`. If the feature fails on the preview, shoot what the user sees anyway and say so in the step. Re-shoot steps a fix changes.
- onboarding-ux: `before/NN-<slug>` and `after/` for every distinct screen; `changes/` close-ups.
- app-ux: `before/<persona>-NN-<slug>`, `after/` for screens a fix touches, `changes/`.
- visual: every screenshot at three sizes, light and once dark (`<name>-dark`), in `before/` and `after/`, same state and data. Checks run only on screens you change, and no check may get worse; contrast must pass in both themes. The e2e step does not apply (no new flow).
