# Visual design: pick screens and shoot before
Pick the screens, then photograph them on the preview as a brand-new user.

## Inputs
`preview`, `run_dir`, `visual/history.json`, `preferences.md`.

## Procedure
1. From `visual/history.json`, pick 4 to 6 screens people see most that were not looked at in the last 7 days. Main screens first: home, chat, tasks list, task detail, projects, coworkers and agents, drive, settings.
2. Use the chrome-devtools MCP in a new isolated page, as a brand-new user only. Sign up with `node ~/.local/share/codepat/current/scripts/mailbox.ts create|code <run_dir>/mailbox.json`. Take the quickest path through setup.
3. Behave like a real user: start at the preview root, click and type only. No URL jumps, no JavaScript form filling, no test-auth shortcuts.
4. Fill the screens with realistic data through the UI so they are not empty: a project, a few tasks, a chat message. Normal free actions are allowed even when Sokosumi calls its own AI behind them.
5. Shoot each screen to `<run_dir>/before/NN-<slug>` in light mode and once in dark mode (`colorScheme: dark`, saved as `<name>-dark`), at the sizes and joined as in screens-and-checks.
6. Check each image for real names, emails, chats or customer data before it is kept.

Skills: screens-and-checks, privacy-rules, loop-memory

## Boundaries
- Never the admin area or marketing pages.
- Never buy credits, spend credits on paid agents or jobs, pay, send invites or connect real accounts.
- Never write to the database directly. Never use Patrick's account.

## Outputs
`screens: list of slugs`, `before_dir: path`, `mailbox_json: path`
