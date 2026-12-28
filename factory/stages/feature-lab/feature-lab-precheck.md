# Pre-work check
Find out what already exists before inventing anything. Feature lab runs four times a day.

Skills: pre-work-checks, loop-memory

## Inputs
- `identifier`: the task identifier from `codepat task-status`.
- `goal`: invent one feature Sokosumi can't do today. Not UX polish; the UX loops cover that.

## Procedure
1. Run the pre-work-checks skill's duplicate search for this run: other runs' entries in `features/ideas.json` (any status), PRs merged in the last 30 days, open PRs.
   - `gh pr list -R masumi-network/sokosumi --state merged --search "merged:>=<date 30 days ago>" --limit 200 --json title`
   - the same with `--state open`.
2. Check for an idea with status `requested`. Note the oldest one's id.
3. Report what the duplicate search found, including titles the ideation stage must skip.

## Boundaries
- Read only. Change no file, status or PR.
- Do not invent ideas here.
- Do not repeat the backlog gate; it ran before this runbook was read.

## Outputs
- `outcome: clear | blocked`
- `requested_idea`: id of the oldest `requested` idea, or none.
- `skip_list`: titles and ids found by the duplicate search.
