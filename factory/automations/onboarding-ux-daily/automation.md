---
displayName: Daily onboarding UX loop
stage: onboarding-ux
triggers:
  - provider: schedule
    event: cron_fired
    schedule: { name: daily, cron: "0 6 * * *" }
---
Run the onboarding UX loop for today. Check the backlog gate first: if 15 or more loop PRs are open, start nothing and report COMPLETED with "Nothing shipped: skipped, N loop PRs await your review. Nothing needs you."
