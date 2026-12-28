import assert from "node:assert/strict";
import test from "node:test";
import { check, type Policy, type PrFacts } from "./automerge.ts";
import { briefAutomation, briefStage, loadFactory, validateFactory } from "./factory.ts";

test("the shipped factory validates", () => {
  const f = loadFactory();
  assert.deepEqual(validateFactory(f), []);
  assert.match(briefStage(f, "work-review"), /verdict/);
  assert.match(briefAutomation(f, "onboarding-ux-daily"), /Stage: onboarding-ux/);
});

test("validator rejects a broken blueprint", () => {
  const f = loadFactory();
  f.factory.blueprint.stages.work.stages["work-spec"].to = "nowhere";
  f.factory.blueprint.stages.work.stages["work-handoff"].to = "work-triage";
  f.factory.blueprint.stages.work.stages["work-triage"].to = "work-handoff";
  const errors = validateFactory(f).join("\n");
  assert.match(errors, /nowhere is not a sibling/);
  assert.match(errors, /end is not reachable/);
});

const policy: Policy = {
  categories: { docs: { paths: ["**/*.md", "docs/**"], maxChangedLines: 50 } },
  deny: ["**/migrations/**"],
  minScore: 0.9,
  maxPerDay: 2,
};
const good: PrFacts = { files: ["docs/a.md"], lines: 10, checksGreen: true, mergeable: true, draft: false, verdict: "accepted", score: 0.95 };

test("auto-merge: allowed only when everything holds", () => {
  assert.equal(check(good, policy, true, 0).allowed, true);
  assert.match(check(good, policy, false, 0).reasons.join(), /switched off/);
  assert.match(check(good, policy, true, 2).reasons.join(), /daily limit/);
  assert.match(check({ ...good, lines: 51 }, policy, true, 0).reasons.join(), /no category/);
  assert.match(check({ ...good, files: ["docs/a.md", "src/x.ts"] }, policy, true, 0).reasons.join(), /no category/);
  assert.match(check({ ...good, files: ["x/migrations/1.md"] }, policy, true, 0).reasons.join(), /denied paths/);
  assert.match(check({ ...good, verdict: "revision_needed" }, policy, true, 0).reasons.join(), /not accepted/);
  assert.match(check({ ...good, score: undefined }, policy, true, 0).reasons.join(), /below/);
  assert.match(check({ ...good, checksGreen: false, draft: true }, policy, true, 0).reasons.join(), /checks.*\n?|draft/);
});
