---
displayName: Daily visual design loop
stage: visual-design
triggers:
  - provider: schedule
    event: cron_fired
    schedule: { name: daily, cron: "0 19 * * *" }
---
Run the visual design loop for today. Check the backlog gate first: if 15 or more loop PRs are open, start nothing and report COMPLETED with "Nothing shipped: skipped, N loop PRs await your review. Nothing needs you."
