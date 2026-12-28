---
displayName: Daily loop hygiene
stage: loop-hygiene
triggers:
  - provider: schedule
    event: cron_fired
    schedule: { name: daily, cron: "30 5 * * *" }
---
Run loop hygiene now.
