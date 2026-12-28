---
name: preview-demo
description: How to get a Sokosumi PR preview, wait for it, sign up demo personas with mailboxes, and adopt Patrick's account on the preview copy. Use when a stage needs a running preview or a persona walkthrough.
---

# Preview and demo personas

## Preview

Previews only build when a PR touches `apps/` or `packages/`. For audit loops commit a marker file (`chore(web): <loop> baseline marker`), push, and open a ready PR with label `user experience`. Title: a Conventional Commit subject matching the primary commit. Remove the marker when you implement.

1. Comment `/deploy mainnet`. A new PR's first deploy creates a fresh Neon copy of production, and `--reset-db` fails there.
2. Ready when the `Preview deploy` run for your comment succeeds, the Vercel bot shows web and core Ready after your comment, and `<preview>/signup` (or `/signin`) returns 200. Take the host from the Vercel comment. `codepat-wait-preview masumi-network/sokosumi <pr>` waits for it.
3. After fixes, comment `/deploy mainnet --reset-db` to restore the copy, wait the same way, and redo the shots with a new mailbox.

## Personas

Use the chrome-devtools MCP with a new isolated page per persona. Start at the preview root.

- **Mailbox:** `node ~/.local/share/codepat/current/scripts/mailbox.ts create|code <run>/mailbox-<name>.json` for email codes.
- **A, new user:** sign up with a new mailbox, take the quickest path through setup, create the data the area needs through the UI. Free actions only. Normal free app actions are allowed even when Sokosumi calls its own AI behind them (create task, tag suggestions, auto-naming, chat message). Never buy credits, spend credits on paid agents or jobs, pay, send invites, connect real accounts or write to the database directly. Take the skip path in setup.
- **B, Patrick's account:** only when real data adds something. Make a mailbox, then `node ~/.local/share/codepat/current/scripts/preview-account.ts adopt <pr> patrick@nmkr.io <mailbox address>`. It works only on this PR's preview copy: it moves Patrick's account onto the mailbox and replaces every other user's email. Sign in with the code. **Look only:** browse, open, search, filter, sort, open dialogs and cancel them. Never send, post, save, create, delete, invite, pay, hire, run, connect, disconnect or change a setting. A journey that needs a write is done as persona A. After `--reset-db`, adopt again with a new mailbox if a fix is on his screens.

## Per loop

- feature-lab: the preview is the PR itself, so `/deploy mainnet` right after READY FOR REVIEW (no marker). Persona A uses the feature start to finish. Persona B is optional. Check `<preview>/signin` returns 200.
- onboarding-ux: persona A only, scoped to onboarding, "first-time visitor who only has the link", until the normal app with nothing left to set up. Marker `apps/web/.onboarding-ux-baseline`. Check `<preview>/signup`.
- app-ux: personas A and B, walk the area twice, reach it through the app's own navigation. Marker `apps/web/.app-ux-baseline`. Mailbox files `mailbox-<persona>-<phase>.json`. Check `<preview>/signin`.
- visual: brand-new user only, never Patrick's account. Fill screens with realistic data through the UI (a project, a few tasks, a chat message). Marker `apps/web/.visual-baseline`. Sign up again after `--reset-db`. Check `<preview>/signin`.
