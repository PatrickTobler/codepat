---
name: Code Quality
description: Whether the code, tests and comments are well designed and match the repo's conventions.
stages:
  - work-implement
labels:
  - value: approve
    description: Correct, focused, tested, matches conventions. A senior reviewer would approve.
    score: 1
  - value: insufficient_evidence
    description: The transcript shows no diff or too little to judge, or verification output is missing.
    score: 0.5
  - value: block
    description: "A defect a reviewer would insist on fixing: correctness bug, missed edge case, out-of-scope change, skipped checks."
    score: 0
passingScore: 0.8
samplingRate: 100
---
# Rubric
Judge the completed implement stage as a strict maintainer.
1. The diff addresses the stated criteria without unrelated churn.
2. Tests, typechecks and linters ran and passed in the transcript.
3. Return `approve` only when it could merge without follow-up fixes; `insufficient_evidence` when verification is incomplete; `block` on correctness or scope issues.
