# Triage
Establish what is asked and what is already in flight.
Skills: pre-work-checks, privacy-rules

## Inputs
The request in the requester's words, links, logs, screenshots, and decisions already made.

## Procedure
1. Run the `pre-work-checks` skill: existing PRs, tasks and ideas that overlap. Adopt matching work instead of starting parallel work.
2. Decide the goal: `answer` (a question or opinion), `change`, or unclear. Unclear becomes a `scoping` ask.
3. For a bug: if reading the code shows the cause, record the evidence. If not, reproduce it, preferably as a failing test.
4. List candidate approaches with trade-offs and your recommendation. A real choice is never hidden.
5. Size it: XS/S local and obvious; M several files; L/XL cross-cutting or risky.
6. Check every open ask on the `pre-work-checks` scoping list (change wanted, approach, spec, clarifications).

## Boundaries
Do not spec, build or review. Do not turn an answer into a change without the requester's word.

## Outputs
- `goal`: `answer` | `change`
- `next`: `spec` | `implement` (only for `change`)
- `findings`: duplicates found, evidence, size, ambiguity, approaches and your recommendation
- `decisions`: every settled choice, in the requester's words
