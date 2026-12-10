---
name: Proof Validity
description: Whether the visual proof shows what the PR claims.
stages:
  - work-handoff
labels:
  - value: valid
    description: Screenshots show the exact surface, state and behavior claimed, at all three sizes.
    score: 1
  - value: weak
    description: Right area, but a state, size or criterion is missing.
    score: 0.5
  - value: invalid
    description: Proof of a wrong path, an adjacent screen, or a mockup.
    score: 0
passingScore: 0.8
samplingRate: 100
---
# Rubric
Open the uploaded screenshots and compare them with the PR's claims and acceptance criteria. Wrong path or missing state is not valid. A change with no visible surface is `valid` if the PR says so.
