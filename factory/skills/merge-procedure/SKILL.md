---
name: merge-procedure
description: Review round cap, and how to handle Patrick's reply (merge, delete, park, next, drop N, feedback) including update-branch, patch-id check and the merge watcher. Use at INPUT_REQUIRED replies and when reviews hit the round cap.
---

# Review rounds and Patrick's reply

## Review rounds

- At most 3 review rounds per reviewer. On CHANGES, relay every CHANGES file to the builder at once; the builder fixes, pushes or re-shoots, and only the reviewers that asked for changes review again.
- Unambiguous findings go back to the builder. Only ambiguous ones reach a human.
- If the only open finding after round 3 is a small fix (one class, one line, one test), the builder applies it and that reviewer checks only that change as a final round 4. Never drop a whole PR over one small finding.
- Report INPUT_REQUIRED only for a real blocker, with a recommendation. Never ask Patrick to pick "1 or 2" about runbook mechanics; decide and note it in the report.

## Patrick's reply

**merge:** merge what was verified. The repo only merges PRs up to date with `main`, and `main` moves many times a day, so do not redo the review or screenshots because of that.
1. If the PR is behind `main`, run `gh pr update-branch <pr>`. If GitHub reports a conflict, have a builder resolve it (`resolving-merge-conflicts`) and get that reviewed, then continue.
2. Check the PR's own changes are still what was verified:
   `git fetch -q origin && for c in <verified sha> <current head>; do git diff $(git merge-base origin/main $c) $c | git patch-id --stable; done`
   Same id: nothing to re-check. Different id: the Standards reviewer reviews the difference first.
3. `gh pr merge <pr> --squash --auto --delete-branch`. GitHub merges once required checks pass. Do not wait inside your turn: start `codepat-wait --timeout 0 "PR #<pr> merge" codepat-wait-pr masumi-network/sokosumi <pr>` in a Herdr tab, attach it with role `watcher`, report AWAITING_EXTERNAL and end the turn.
   - Exit 0: merged.
   - Exit 1: a required check failed; fix it like review feedback.
   - Exit 3 (or 4, conflicts): `main` moved again; go back to step 1.
   Once merged, update memory (see per loop) and report COMPLETED.

**delete:** `gh pr close <pr> --delete-branch`, mark the work rejected, report COMPLETED. If Patrick gave a reason, add it to `preferences.md` as a short rule (feature-lab: only if general).

**Anything else is feedback.** If it states a general preference or taste rule, add it to `preferences.md`. Hand it to a new builder on the same branch, get it reviewed, redeploy, re-shoot what changed, and post only the steps and changes that changed, with "(updated)" after the title. Then return to INPUT_REQUIRED.

After merge or close, remove the worktree.

## Per loop

- feature-lab:
  - Extra replies. **park:** `gh pr close <pr>` without deleting the branch, set idea `parked`, COMPLETED. **next: <idea id>:** set that idea to `requested` so the next run builds it; treat the rest of the reply as feedback.
  - Memory: merged sets the idea `merged`; delete sets it `rejected` with Patrick's reason.
  - Round cap blocker: still deliver the demo (pitch with "Not approved:", the steps the builder has, next) and report INPUT_REQUIRED with a recommendation among: a smaller version that avoids the blocker (say exactly what it drops), park, or delete. A reply picking a smaller version is feedback: the builder narrows the PR on the same branch and review restarts at round 1.
- onboarding-ux: merged marks the ledger entries merged; delete marks them rejected. Reply options are merge or delete.
- app-ux: merged sets this PR's findings to `merged` in the area file; delete sets them `rejected`. Reply options are merge or delete.
- visual:
  - **drop N:** a designer reverts that change's commit, the Standards reviewer checks the revert, update the PR body, set that idea `rejected`, return to INPUT_REQUIRED.
  - Merged sets the 3 ideas `merged` in `visual/history.json`; delete sets them `rejected`.
  - Review round cap leaves a disputed change dropped (unless it is only a small fix, see above). Direction review: on CHANGES the designer re-picks once, then go with what is approved.

## Auto-merge (off by default)

Before asking Patrick, the `work-handoff` stage may run `codepat automerge check <pr> --verdict <v> --score <n>`. Only when it allows (switch on, small PR in a named category, all checks green, verdict `accepted`, score at or above the minimum, under the daily limit, no denied paths) does `codepat automerge merge <pr> ...` merge it, with the same flags as the Merge reply above. Patrick turns it off with `codepat automerge off`. If it does not allow, ask Patrick as usual. Never merge any other way without his word.
