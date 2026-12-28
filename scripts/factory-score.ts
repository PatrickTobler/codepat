#!/usr/bin/env node
// Scores one task with one scorer: node scripts/factory-score.ts <task-id> <scorer> [--repo o/n]
// Pulls the task's comments from Sokosumi, asks `claude -p` to judge them against the scorer's rubric, appends the result to
// $CODEPAT_DATA_DIR/factory/scores.jsonl. ponytail: the transcript is the task's comments, not the full run log.
import { execFileSync } from "node:child_process";
import { appendFileSync, mkdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { loadFactory } from "../src/factory.ts";

const [taskId, name] = process.argv.slice(2);
const scorer = loadFactory().scorers[name];
if (!taskId || !scorer) throw new Error(`Usage: factory-score.ts <task-id> <scorer>. Scorers: ${Object.keys(loadFactory().scorers).join(", ")}`);
const env = Object.fromEntries(readFileSync(join(homedir(), ".config/codepat/environment"), "utf8").split("\n").filter(l => /^[A-Z_]+=/.test(l)).map(l => l.split(/=(.*)/s).slice(0, 2)));
const api = env.CODEPAT_API_URL ?? "https://api.sokosumi.com/v1";
const res = await fetch(`${api}/tasks/${taskId}/events?limit=100`, { headers: { Authorization: `Bearer ${env.CODEPAT_API_KEY}` } });
if (!res.ok) throw new Error(`events ${res.status}`);
const transcript = ((await res.json()) as any).data.filter((e: any) => e.comment).map((e: any) => `[${e.createdAt}] ${e.actor?.type}: ${e.comment}`).join("\n\n").slice(-60_000);
const labels = scorer.meta.labels.map((l: any) => `- ${l.value} (${l.score}): ${l.description}`).join("\n");
const prompt = `${scorer.body}\n\nLabels:\n${labels}\n\nTranscript:\n${transcript}\n\nAnswer with one JSON object only: {"label": "<value>", "evidence": "<one sentence>"}`;
const out = execFileSync("claude", ["-p", prompt, "--output-format", "text"], { encoding: "utf8", maxBuffer: 10_000_000 });
const verdict = JSON.parse(/\{[\s\S]*\}/.exec(out)![0]);
const score = scorer.meta.labels.find((l: any) => l.value === verdict.label)?.score;
if (score === undefined) throw new Error(`Unknown label ${verdict.label}`);
const dir = join(process.env.CODEPAT_DATA_DIR ?? join(homedir(), ".local/share/codepat"), "factory");
mkdirSync(dir, { recursive: true });
const row = { at: new Date().toISOString(), taskId, scorer: name, ...verdict, score, passed: score >= (scorer.meta.passingScore ?? 1) };
appendFileSync(join(dir, "scores.jsonl"), JSON.stringify(row) + "\n");
console.log(JSON.stringify(row));
