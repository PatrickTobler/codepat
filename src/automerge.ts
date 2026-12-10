import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, matchesGlob } from "node:path";

// Auto-merge is off unless switched on, and only for PRs that fit a named category in factory.yaml (x-codepat.autoMerge).
// Switch: `codepat automerge on|off` (a file read at merge time, no redeploy). CODEPAT_AUTOMERGE=off also wins.

export interface PrFacts { files: string[]; lines: number; checksGreen: boolean; mergeable: boolean; draft: boolean; verdict?: string; score?: number }
export interface Policy {
  categories: Record<string, { paths: string[]; maxChangedLines: number }>;
  deny: string[];
  minScore: number;
  maxPerDay: number;
}

const dataDir = () => process.env.CODEPAT_DATA_DIR ?? join(homedir(), ".local/share/codepat");
const switchFile = () => join(dataDir(), "automerge.json");
const logFile = () => join(dataDir(), "automerge.jsonl");

export const isOn = (): boolean => {
  if (process.env.CODEPAT_AUTOMERGE === "off") return false;
  try { return JSON.parse(readFileSync(switchFile(), "utf8")).enabled === true; } catch { return false; }
};
export function setSwitch(enabled: boolean): void {
  mkdirSync(dataDir(), { recursive: true });
  writeFileSync(switchFile(), JSON.stringify({ enabled, at: new Date().toISOString() }));
}
const mergedToday = (): number => {
  if (!existsSync(logFile())) return 0;
  const day = new Date().toISOString().slice(0, 10);
  return readFileSync(logFile(), "utf8").split("\n").filter(l => l.includes(`"at":"${day}`)).length;
};

/** Pure policy check. Every reason it returns is a reason to leave the merge to a human. */
export function check(facts: PrFacts, policy: Policy, on = isOn(), today = mergedToday()): { allowed: boolean; category?: string; reasons: string[] } {
  const reasons: string[] = [];
  if (!on) reasons.push("auto-merge is switched off");
  if (today >= policy.maxPerDay) reasons.push(`daily limit of ${policy.maxPerDay} reached`);
  if (facts.draft) reasons.push("PR is a draft");
  if (!facts.checksGreen) reasons.push("checks are not all green");
  if (!facts.mergeable) reasons.push("PR is not mergeable");
  if (facts.verdict !== "accepted") reasons.push(`review verdict is ${facts.verdict ?? "missing"}, not accepted`);
  if ((facts.score ?? 0) < policy.minScore) reasons.push(`score ${facts.score ?? "missing"} is below ${policy.minScore}`);
  const denied = facts.files.filter(f => policy.deny.some(g => matchesGlob(f, g)));
  if (denied.length) reasons.push(`touches denied paths: ${denied.slice(0, 3).join(", ")}`);
  const category = Object.entries(policy.categories).find(([, c]) => facts.files.length > 0 && facts.files.every(f => c.paths.some(g => matchesGlob(f, g))) && facts.lines <= c.maxChangedLines)?.[0];
  if (!category) reasons.push("no category covers these files at this size");
  return { allowed: reasons.length === 0, category, reasons };
}

export function prFacts(repo: string, pr: string, extra: { verdict?: string; score?: number }): PrFacts {
  const v = JSON.parse(execFileSync("gh", ["pr", "view", pr, "-R", repo, "--json", "files,additions,deletions,isDraft,mergeable,statusCheckRollup"], { encoding: "utf8" }));
  const checks: any[] = v.statusCheckRollup ?? [];
  return {
    files: v.files.map((f: any) => f.path),
    lines: v.additions + v.deletions,
    checksGreen: checks.length > 0 && checks.every(c => ["SUCCESS", "NEUTRAL", "SKIPPED"].includes(c.conclusion ?? c.state)),
    mergeable: v.mergeable === "MERGEABLE",
    draft: v.isDraft,
    ...extra,
  };
}

/** Check, then merge with the repo's usual flags and log it. Never merges when the check fails. */
export function merge(repo: string, pr: string, policy: Policy, extra: { verdict?: string; score?: number }): ReturnType<typeof check> {
  const result = check(prFacts(repo, pr, extra), policy);
  if (result.allowed) {
    execFileSync("gh", ["pr", "merge", pr, "-R", repo, "--squash", "--auto", "--delete-branch"], { stdio: "inherit" });
    appendFileSync(logFile(), JSON.stringify({ at: new Date().toISOString(), repo, pr, category: result.category }) + "\n");
  }
  return result;
}
