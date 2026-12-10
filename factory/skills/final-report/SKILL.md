---
name: final-report
description: The one report card every loop ends with: what we built, Before | After screenshots, links, checks and reply options. Use when writing the final INPUT_REQUIRED or COMPLETED comment of any loop.
---

# Final report

Every loop ends with one comment in this exact layout. Patrick reads it in 20 seconds. Screenshots first, words second. Under 120 words outside the table.

```
**<Loop> · <YYYY-MM-DD>: <what we built, one line>**

| Change | Before | After |
|---|---|---|
| 1. <title> | <image> | <image> |

**Built**
- <change>: <why the user cares> (at most 3)

**Try it:** <preview link> · PR <link>
**Checks:** typecheck ✓ tests ✓ a11y <score> · Standards ✓ Spec ✓ Visual ✓ (<n> rounds)
**Not done:** <dropped or blocked, one line, or "none">
**Details:** <link to uploaded details.md>

**Reply:** `merge` · `delete`<loop extras>
```

Rules:
- One row per change, one image per cell: the joined phone, tablet and desktop shot for the screen, or the close-up when the change is small.
- Every image is checked with `privacy-rules`. A cell that cannot be shown says "In the task".
- Status INPUT_REQUIRED when the reply is needed. Nothing built: status COMPLETED, line one says `Nothing shipped: <reason>`, drop the table, end `Nothing needs you.`
- Reply options are always `merge` and `delete`. Extras by loop: feature-lab `park`, `next: <idea id>`; visual-design `drop N`. Any other reply is feedback.
- Never ask about runbook mechanics. Decide and note it in Details.

The spec at the start is just as plain: goal, proof (before/after screenshots at three sizes), this card. The schedule description says so in six lines.
