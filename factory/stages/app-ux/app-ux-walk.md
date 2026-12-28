# App UX: walk
Walk the area twice, as a new user and as Patrick's real account, and record every screen.

## Inputs
- `area`, `lens`, `routes`, `preview_url`, `pr`, `run_dir`

## Procedure
1. Read `preferences.md` and `app-ux/areas/<area>.json`. Do not repeat a finding that is `in-pr`, `merged` or `rejected`, unless the code behind it changed since; then say so.
2. Run the `ux-audit` skill scoped to the area's routes and the lens: phases 1 to 4 and 6, at the three sizes with the checks in screens-and-checks. Keep the hard gates (console errors, failed requests, accessibility, layout). Use the chrome-devtools MCP, a new isolated page per persona.
3. Act as a real user: start at the preview root, reach the area through the app's own navigation. Click and type only. No URL jumps, no JavaScript form filling, no test-auth shortcuts. Email codes: `node ~/.local/share/codepat/current/scripts/mailbox.ts create|code <run>/mailbox-<persona>-<phase>.json`.
4. Persona A, new user: sign up with a new mailbox, take the quickest path through setup (the onboarding loop covers setup). Create the data the area needs through the UI. Free app actions are allowed, even when Sokosumi calls its own AI models (creating a task, tag suggestions, auto-naming, chat message).
5. Persona B, Patrick: make a mailbox, run `node ~/.local/share/codepat/current/scripts/preview-account.ts adopt <pr> patrick@nmkr.io <mailbox address>` (works only on this PR's preview copy; it moves Patrick's account onto the mailbox and replaces every other user's email). Sign in with the code. Look only: browse, open, search, filter, sort, open dialogs and cancel them. A journey that needs a write is done as persona A.
6. Shoot every distinct screen to `before/<persona>-NN-<slug>`. In the area file, add the journeys walked and the links seen between screens.

Skills: screens-and-checks, privacy-rules, loop-memory

## Boundaries
- Never buy credits, spend credits on paid agents or jobs, pay, send invites or connect real accounts.
- Persona B never sends, posts, saves, creates, deletes, invites, pays, hires, runs, connects, disconnects or changes a setting.
- Persona B screenshots stay in the Sokosumi task only.

## Outputs
- `before_dir`, `checks_file`
- `gates_status: green | failing`
