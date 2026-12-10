---
displayName: Sokosumi task for CodePat
triggers:
  - provider: sokosumi
    event: task_assigned
---
A task was assigned to the CodePat coworker. Read it with `codepat task-status`, then start the blueprint at its start edges. A comment on an existing task is a follow-up: resume that task's stage, do not start a parallel run.
