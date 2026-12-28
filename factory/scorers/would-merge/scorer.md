---
name: Would Patrick merge this
description: Predicts Patrick's merge decision for a delivered PR, from his own past replies and preferences.
stages:
  - work-handoff
labels:
  - value: merge
    description: Fits his stated preferences, solves a real problem, small and clear, proof matches the claim.
    score: 1
  - value: unsure
    description: Plausible, but a preference or proof gap leaves doubt.
    score: 0.5
  - value: delete
    description: Breaks a stated preference, duplicates existing work, solves no clear problem, or is bloated for its value.
    score: 0
passingScore: 0.8
samplingRate: 100
---
# Rubric
Read `~/.local/share/codepat/loops/preferences.md`, then the PR (title, body, diff size, proof) and the transcript. Judge as Patrick would.
1. Does it break any rule in `preferences.md`? That is `delete`.
2. Is the problem real and the change the smallest that solves it? Is the diff proportionate (about 400 lines without tests, locales, lockfiles)?
3. Does the proof show the exact path and state claimed? Wrong or missing proof is `unsure` at best.
4. Is it a duplicate of an open or merged PR? That is `delete`.
Return one label with one sentence of evidence.
