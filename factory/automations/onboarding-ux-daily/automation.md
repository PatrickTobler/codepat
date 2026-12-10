---
displayName: Daily onboarding UX loop
stage: onboarding-ux
triggers:
  - provider: schedule
    event: cron_fired
    schedule: { name: daily, cron: "0 6 * * *" }
---
Run the onboarding UX loop for today. Check the backlog gate first: if 15 or more loop PRs are open, start nothing and report COMPLETED with "Skipped: N loop PRs await Patrick's review."
