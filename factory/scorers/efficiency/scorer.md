---
name: Efficiency
description: Whether workers went straight to the result or wasted effort on rework and repetition.
workers:
  - foreman
  - builder
labels:
  - value: efficient
    description: Direct path, nothing re-read or re-run without cause.
    score: 1
  - value: wasteful
    description: Repeated reads or runs, avoidable rework, or back-and-forth that a first read would have avoided.
    score: 0.3
passingScore: 0.8
samplingRate: 25
---
# Rubric
Count redundant steps and rework in the transcript. A retry after a real failure is not waste.
