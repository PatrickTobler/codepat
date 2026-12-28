---
displayName: Feature lab (4× a day)
stage: feature-lab
triggers:
  - provider: schedule
    event: cron_fired
    schedule: { name: four-times-a-day, cron: "0 7,10,13,16 * * *" }
---
Run one feature lab run. Check the backlog gate first: if 15 or more loop PRs are open, start nothing and report COMPLETED with "Nothing shipped: skipped, N loop PRs await your review. Nothing needs you."
