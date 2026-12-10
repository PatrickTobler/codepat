---
name: loop-memory
description: Where the Sokosumi loops keep memory (~/.local/share/codepat/loops/), what each file holds and who may write it. Use when a stage reads or updates preferences, ideas, area maps, ledgers or history.
---

# Loop memory

All memory lives in `~/.local/share/codepat/loops/`, a local git repo. Never delete entries; history is how runs avoid repeating themselves.

## Files

- `preferences.md`: Patrick's rules, learned from his replies. Shared by every loop. Read it first. Add a short rule when a reply states a general preference or a reason for delete.
- `features/ideas.json`: every feature idea any run had. Fields: `id` (kebab-case slug), `title`, `pitch` (one sentence), `areas`, `date`, `task`, `status` (`candidate`, `requested`, `built`, `merged`, `rejected`, `parked`), `pr`, `reason`.
- `app-ux/areas/<area>.json`: the app map: routes, journeys walked, links seen between screens, audits and findings with status (`open`, `in-pr`, `merged`, `rejected`, `deferred`). Only the area's own task writes its file. Every other loop reads it and never writes it.
- `app-ux/plan-<date>.json`: each day's area ranking and why.
- `app-ux/runs/<YYYY-MM-DD>-<identifier>/`, `onboarding-ux/<YYYY-MM-DD>-<identifier>/`, `visual/runs/<YYYY-MM-DD>-<identifier>/`, `features/runs/<YYYY-MM-DD>-<identifier>/`: run directories (reports, drafts, screenshots, reviews, `result.json`, `uploaded-files.json`).
- `onboarding-ux/ledger.md`: past onboarding findings.
- `visual/history.json`: one entry per run (date, task, screens looked at, ideas with status `in-pr`, `merged`, `rejected`, `open`) and per screen the date it was last looked at.

## Rules

- Other runs share these files during the day. Re-read right before you write, keep their entries, and commit right after: `git -C ~/.local/share/codepat/loops commit -am "<identifier> <what>"`.
- The builder lists in `notes.md` which skills it used for what.

## Per loop

- feature-lab: read `preferences.md`, `ideas.json`, area files. Add all 8 ideas to `ideas.json` (`candidate`, or `built` for the pick). If an idea is `requested`, claim the oldest by setting it `built` with your task id and commit. Set the idea's `pr` before DONE.
- onboarding-ux: read the ledger and open PRs whose branch ends in `-onboarding-ux`; do not redo those findings. Append today's findings to the ledger.
- visual: snapshot memory before setup (`git -C ~/.local/share/codepat/loops add -A && git -C ~/.local/share/codepat/loops commit -qm "snapshot <YYYY-MM-DD> visual"`, skip if nothing changed). After write-up update `visual/history.json`: the run, the screens and their date, every idea with status (`in-pr` for the 3 built, else `open`).
- app-ux: the planning task snapshots (`... commit -qm "snapshot <YYYY-MM-DD>"`). The area builder does not repeat a finding that is `in-pr`, `merged` or `rejected` unless the code behind it changed since; then say so. It records journeys and links, and after write-up appends the audit (`date`, `task`, `sha` of origin/main used, `lens`, `pr`) and sets each finding's status (`in-pr` for this PR's fixes, else `open`).
