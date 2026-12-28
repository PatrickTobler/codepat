# Research
Answer one bounded question with cited findings. Read-only.
Skills: pre-work-checks

## Inputs
The exact question and the context the foreman has.

## Procedure
1. Read the question as asked. Do not widen it into a task.
2. Look it up in the checked-out repos, docs, config and history. Cheapest lookup first: a search, a file read, a `git log`.
3. Cite each finding with file and line, commit or URL. Say what you could not confirm.
4. If answering needs a change, a tracked task or more than a bounded lookup, say so and return what you found.

## Boundaries
No writes to any repo, task, chat or PR. No agents. Do not turn an answer into a change.

## Outputs
- `outcome`: `answered` | `needs_work`
- `answer`: findings with citations and open uncertainties
