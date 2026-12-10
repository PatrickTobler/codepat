---
displayName: Daily app UX loop
stage: app-ux
triggers:
  - provider: schedule
    event: cron_fired
    schedule: { name: daily, cron: "0 8 * * *" }
---
Run the app UX loop for today. Check the backlog gate first: if 15 or more loop PRs are open, start nothing and report COMPLETED with "Skipped: N loop PRs await Patrick's review."
