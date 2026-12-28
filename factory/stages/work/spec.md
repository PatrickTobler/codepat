# Spec
Write the requirements and the approach for approval.
Skills: pre-work-checks

## Inputs
Triage findings and decisions.

## Procedure
1. Write a short spec: problem, behavior, acceptance criteria (each an executable check), approach, what is out of scope.
2. Commit it to a draft PR on its own branch.
3. Open the `approval` gate.

## Boundaries
No implementation. Do not widen scope beyond the request.

## Outputs
- `spec`: PR link and path
- `approval`: `approved` | `changes_requested` (with the feedback) | `declined`
