---
name: Stage Transitions
description: Whether the foreman followed the blueprint's edges and gates and recorded each move.
workers:
  - foreman
labels:
  - value: consistent
    description: Every move followed an edge whose `when` held, gates were relayed to Patrick, and each move was recorded with `codepat factory stage`.
    score: 1
  - value: noncompliant
    description: A move was missing, unrecorded, skipped a stage, bypassed an open gate, or the foreman answered a gate itself.
    score: 0.2
  - value: not_applicable
    description: No stage move happened.
    score: 1
passingScore: 0.8
samplingRate: 100
---
# Rubric
Compare the recorded stage moves (`codepat factory stage` events) and the task transcript with the blueprint in `factory/factory.yaml`. A gate answered by the foreman instead of Patrick is `noncompliant`. A review loop beyond 3 rounds without reporting is `noncompliant`.
