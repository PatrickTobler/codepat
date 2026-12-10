#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { reassignOwnedTask, userApi } from "./projects.ts";
import { record } from "./state.ts";
import { control } from "./client.ts";
import { briefAutomation, briefStage, defaultFactoryDir, loadFactory, validateFactory } from "./factory.ts";
import { check, isOn, merge, prFacts, setSwitch, type Policy } from "./automerge.ts";

const [action, ...args] = process.argv.slice(2);
if (action === "--help" || action === "help" || !action) {
  console.log(`CodePat (Node 24)
status | repositories | instances | projects | project <uuid>
task-status [task-id]
task-start-now <task-id>   (from chat, only when the user asks a waiting task to start now)
task-continue <task-id> --file <comment.md>
task-upload --file <path> [--name <filename>]
task-create --distinct --project <uuid> --name <name> --description-file <path>
task-recover <task-id> (owner/admin recovery; not available to a scoped turn)
task-report <status> --file <comment.md>
task-runtime list
task-input list
tasks --project <uuid>
task-consolidate <original-task-id> --duplicate <task-id> --file <reason.md>   (from chat: fold a confirmed duplicate into the original; confirm both statuses after)
task-input ack <input-id> --outcome <handled|relayed> --evidence <text>
task-runtime attach --kind <herdr|external> --id <resource> --role <role>
task-runtime detach --kind <herdr|external> --id <resource> [--keep]   (closes a herdr pane unless --keep)
task-project <task> --project <uuid> --owner-config <private-json>
factory validate [dir] | brief <automation|stage> | stage <next-stage> [key=value ...]
automerge on|off|status | check <pr> [--repo o/n] [--verdict v] [--score n] | merge <pr> [same flags]
Coordinator commands require an active CODEPAT_JOB_ID and scoped CODEPAT_CONFIG.
Owner reassignment uses a separate explicit user credential; see docs/projects.md.`);
  process.exit(0);
}
function option(name: string): string {
  const index = args.indexOf(name);
  const value = args[index + 1];
  if (index < 0 || !value || value.startsWith("--")) throw new Error(`Missing value for ${name}`);
  return value;
}
if (action === "task-project") {
  const config = record(JSON.parse(readFileSync(option("--owner-config"), "utf8")));
  console.log(JSON.stringify(await reassignOwnedTask(userApi(config), config, args[0], option("--project")), null, 2));
  process.exit(0);
}
if (action === "task-recover") {
  console.log(JSON.stringify(await control(action, { taskId: args[0] }), null, 2));
  process.exit(0);
}
if (action === "factory" && args[0] !== "stage") {
  const f = loadFactory(args[0] === "validate" && args[1] ? resolve(args[1]) : defaultFactoryDir());
  if (args[0] === "validate") {
    const errors = validateFactory(f);
    console.log(errors.length ? errors.join("\n") : `ok: ${Object.keys(f.workers).length} workers, ${Object.keys(f.automations).length} automations, ${Object.keys(f.scorers).length} scorers, ${f.skills.length} skills`);
    process.exit(errors.length ? 1 : 0);
  }
  if (args[0] !== "brief" || !args[1]) throw new Error("Usage: factory validate [dir] | brief <automation|stage> | stage <next-stage> [key=value ...]");
  console.log(f.automations[args[1]] ? briefAutomation(f, args[1]) : briefStage(f, args[1]));
  process.exit(0);
}
if (action === "automerge") {
  const flag = (n: string) => (args.includes(n) ? option(n) : undefined);
  if (args[0] === "on" || args[0] === "off") { setSwitch(args[0] === "on"); console.log(`auto-merge ${args[0]}`); process.exit(0); }
  if (args[0] === "status") { console.log(isOn() ? "on" : "off"); process.exit(0); }
  const policy = loadFactory().factory["x-codepat"]?.autoMerge as Policy | undefined;
  if (!policy || !["check", "merge"].includes(args[0]) || !args[1]) throw new Error("Usage: automerge on|off|status | check|merge <pr> [--repo o/n] [--verdict v] [--score n]");
  const extra = { verdict: flag("--verdict"), score: flag("--score") ? Number(flag("--score")) : undefined };
  const repo = flag("--repo") ?? "masumi-network/sokosumi";
  const result = args[0] === "merge" ? merge(repo, args[1], policy, extra) : check(prFacts(repo, args[1], extra), policy);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.allowed ? 0 : 2);
}
const jobId = process.env.CODEPAT_JOB_ID;
if (!jobId) throw new Error("CODEPAT_JOB_ID is not set. This command only works inside a CodePat turn, not a plain terminal session.");
let body: Record<string, unknown> = { jobId };
switch (action) {
  case "status":
  case "projects":
  case "repositories":
  case "instances":
    break;
  case "task-status":
    body = { jobId, ...(args[0] ? { taskId: args[0] } : {}) };
    break;
  case "task-continue":
    body = { jobId, taskId: args[0], text: readFileSync(option("--file"), "utf8") };
    break;
  case "task-start-now":
    body = { jobId, taskId: args[0] };
    break;
  case "tasks":
    body = { jobId, projectId: option("--project") };
    break;
  case "task-consolidate":
    body = { jobId, taskId: args[0], duplicateId: option("--duplicate"), text: readFileSync(option("--file"), "utf8") };
    break;
  case "task-upload":
    body = {
      jobId,
      // The bridge runs elsewhere, so a relative path must be resolved against this shell.
      path: resolve(option("--file")),
      ...(args.includes("--name") ? { name: option("--name") } : {}),
    };
    break;
  case "project":
    body = { jobId, projectId: args[0] };
    break;
  case "task-report":
    body = { jobId, status: args[0], text: readFileSync(option("--file"), "utf8") };
    break;
  case "task-create":
    if (!args.includes("--distinct")) throw new Error("task-create requires --distinct; use task-continue for follow-ups");
    body = { jobId, distinct: true, projectId: option("--project"), name: option("--name"), description: readFileSync(option("--description-file"), "utf8") };
    break;
  case "task-runtime":
    body = {
      jobId,
      operation: args[0],
      ...(args[0] === "list" ? {} : { kind: option("--kind"), resourceId: option("--id") }),
      ...(args[0] === "attach" ? { role: option("--role") } : {}),
      ...(args[0] === "detach" && args.includes("--keep") ? { keep: true } : {}),
    };
    break;
  case "factory": // factory stage <next> k=v ...
    body = { jobId, stage: args[1], outputs: Object.fromEntries(args.slice(2).map(a => a.split(/=(.*)/s).slice(0, 2))) };
    break;
  case "task-input":
    body = { jobId, operation: args[0], ...(args[0] === "ack" ? { inputId: args[1], outcome: option("--outcome"), evidence: option("--evidence") } : {}) };
    break;
  default:
    throw new Error(
      "Usage: cli.ts status | repositories | instances | projects | project <uuid> | task-status [task-id] | task-continue <task-id> --file <comment.md> | task-upload --file <path> [--name <filename>] | task-report <status> --file <comment.md>",
    );
}
console.log(JSON.stringify(await control(action, body), null, 2));
