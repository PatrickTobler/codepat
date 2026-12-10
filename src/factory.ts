import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parse } from "yaml";

// Loads and checks a factory tree (docs/open-factory-spec/SPEC.md, v0.1) and renders the brief a worker follows.
// ponytail: checks the invariants this factory relies on, not every JSON-schema field. Add schemas/ validation if we publish the tree.

type Obj = Record<string, any>;
export interface Edge { stage: string; when?: string }
export interface Factory {
  dir: string;
  factory: Obj;
  workers: Record<string, { meta: Obj; body: string }>;
  automations: Record<string, { meta: Obj; body: string }>;
  scorers: Record<string, { meta: Obj; body: string }>;
  runners: string[];
  skills: string[];
}

export const defaultFactoryDir = (): string => process.env.CODEPAT_FACTORY ?? resolve(import.meta.dirname, "..", "factory");
const RESERVED = new Set(["start", "end", "foreman"]);
const names = (dir: string): string[] => (existsSync(dir) ? readdirSync(dir).filter(n => !n.startsWith(".")).sort() : []);

function frontmatter(text: string, file: string): { meta: Obj; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text.replace(/\r\n?/g, "\n"));
  if (!m) throw new Error(`${file}: missing --- frontmatter fence`);
  return { meta: parse(m[1]) ?? {}, body: m[2] };
}

export function loadFactory(dir = defaultFactoryDir()): Factory {
  const read = (p: string) => readFileSync(join(dir, p), "utf8");
  const md = (kind: string, file: string) =>
    Object.fromEntries(names(join(dir, kind)).filter(n => existsSync(join(dir, kind, n, file))).map(n => [n, frontmatter(read(`${kind}/${n}/${file}`), `${kind}/${n}/${file}`)]));
  return {
    dir,
    factory: parse(read("factory.yaml")),
    workers: md("workers", "worker.md"),
    automations: md("automations", "automation.md"),
    scorers: md("scorers", "scorer.md"),
    runners: names(join(dir, "runners")).filter(n => n.endsWith(".yaml")).map(n => n.slice(0, -5)),
    skills: names(join(dir, "skills")).filter(n => existsSync(join(dir, "skills", n, "SKILL.md"))),
  };
}

export const edges = (to: unknown): Edge[] =>
  (Array.isArray(to) ? to : to == null ? [] : [to]).map(e => (typeof e === "string" ? { stage: e } : e));

/** Every stage with its scope path, in document order. */
export function stageIndex(blueprint: Obj): Map<string, { stage: Obj; scope: Obj; path: string[] }> {
  const out = new Map<string, { stage: Obj; scope: Obj; path: string[] }>();
  const walk = (scope: Obj, path: string[]) => {
    for (const [name, stage] of Object.entries<Obj>(scope.stages ?? {})) {
      if (!out.has(name)) out.set(name, { stage, scope, path });
      if (stage.stages) walk(stage, [...path, name]);
    }
  };
  walk(blueprint, []);
  return out;
}

const cronField = /^(\*|\d+(-\d+)?(\/\d+)?|\*\/\d+)(,(\*|\d+(-\d+)?(\/\d+)?|\*\/\d+))*$/;

export function validateFactory(f: Factory): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(m);
  const fy = f.factory;
  if (fy.schemaVersion !== "0.1") err('factory.yaml: schemaVersion must be "0.1"');
  if (!fy.name) err("factory.yaml: name is required");
  if (!Array.isArray(fy.repositories)) err("factory.yaml: repositories is required");
  const wd = fy.workerDefaults ?? {};
  if (Number(!!wd.model) + Number(!!wd.harness) !== 1) err("factory.yaml: workerDefaults needs exactly one of model or harness");
  if (wd.runner && !f.runners.includes(wd.runner)) err(`factory.yaml: runner ${wd.runner} has no runners/${wd.runner}.yaml`);

  const workers = Object.keys(f.workers);
  const foremen = workers.filter(w => f.workers[w].meta.workerRole === "foreman");
  if (foremen.length !== 1) err(`workers: exactly one foreman required, found ${foremen.length}`);
  for (const [n, w] of Object.entries(f.workers)) {
    if (w.meta.model && w.meta.harness) err(`workers/${n}: model and harness are mutually exclusive`);
    if (w.meta.runner && !f.runners.includes(w.meta.runner)) err(`workers/${n}: runner ${w.meta.runner} not found`);
    if (fy.blueprint && w.meta.spawnableBy) err(`workers/${n}: spawnableBy is not allowed with a blueprint`);
    if (!w.body.trim()) err(`workers/${n}: empty prompt`);
  }

  const bp = fy.blueprint;
  const stages = bp ? stageIndex(bp) : new Map();
  if (bp) {
    if (bp.worker !== foremen[0]) err("blueprint.worker must be the foreman");
    const seen = new Set<string>();
    const check = (scope: Obj, label: string) => {
      const own = Object.keys(scope.stages ?? {});
      const targets = (to: unknown) => edges(to);
      for (const e of targets(scope.start?.to)) {
        if (e.stage === "end") err(`${label}: start.to cannot be end`);
        else if (!own.includes(e.stage)) err(`${label}: start.to ${e.stage} is not a sibling stage`);
      }
      if (!scope.start?.to) err(`${label}: start.to is required`);
      for (const name of own) {
        const st = scope.stages[name];
        if (seen.has(name)) err(`stage ${name}: duplicate name`);
        seen.add(name);
        if (!name || name.includes("/") || RESERVED.has(name)) err(`stage ${name}: reserved or invalid name`);
        if (st.worker && !workers.includes(st.worker)) err(`stage ${name}: unknown worker ${st.worker}`);
        if (!st.stages) {
          if (!st.prompt) err(`stage ${name}: prompt is required`);
          else if (st.prompt.file) {
            const p = resolve(f.dir, st.prompt.file);
            if (!p.startsWith(resolve(f.dir) + "/") || !existsSync(p)) err(`stage ${name}: prompt file ${st.prompt.file} not found`);
          }
          const external: string[] = fy["x-codepat"]?.externalSkills ?? [];
          for (const s of stageSkills(f, st)) if (!f.skills.includes(s) && !external.includes(s)) err(`stage ${name}: unknown skill ${s}`);
          for (const e of targets(st.to)) if (e.stage !== "end" && !own.includes(e.stage)) err(`stage ${name}: to ${e.stage} is not a sibling stage`);
          if (targets(st.to).length === 0) err(`stage ${name}: needs a to edge`);
          for (const [g, gate] of Object.entries<Obj>(st.gates ?? {})) if (!gate.prompt && !gate.when) err(`stage ${name}: gate ${g} needs a prompt or when`);
        } else {
          check(st, `scope ${name}`);
        }
        if (st.stages) for (const e of targets(st.to)) if (e.stage !== "end" && !own.includes(e.stage)) err(`stage ${name}: to ${e.stage} is not a sibling stage`);
      }
      // end must be reachable from start in this scope
      const reach = new Set<string>();
      const todo = targets(scope.start?.to).map(e => e.stage);
      while (todo.length) {
        const n = todo.pop()!;
        if (reach.has(n) || n === "end" || !scope.stages?.[n]) continue;
        reach.add(n);
        todo.push(...targets(scope.stages[n].to).map(e => e.stage));
      }
      if (own.length && ![...reach].some(n => targets(scope.stages[n].to).some(e => e.stage === "end"))) err(`${label}: end is not reachable`);
    };
    check(bp, "blueprint");
  }

  for (const [n, a] of Object.entries(f.automations)) {
    const t = a.meta.triggers;
    if (!Array.isArray(t) || !t.length) err(`automations/${n}: needs at least one trigger`);
    if (a.meta.worker && a.meta.stage) err(`automations/${n}: worker and stage are mutually exclusive`);
    if (a.meta.worker && !workers.includes(a.meta.worker)) err(`automations/${n}: unknown worker`);
    if (a.meta.stage && !stages.has(a.meta.stage)) err(`automations/${n}: unknown stage ${a.meta.stage}`);
    for (const x of t ?? []) {
      if (x.provider === "schedule") {
        const cron = String(x.schedule?.cron ?? "").trim().split(/\s+/);
        if (cron.length !== 5 || !cron.every(c => cronField.test(c) || /^[A-Za-z]{3}(,[A-Za-z]{3})*$/.test(c))) err(`automations/${n}: bad cron "${x.schedule?.cron}"`);
      } else if (x.schedule) err(`automations/${n}: schedule only on provider schedule`);
    }
    if (!a.body.trim()) err(`automations/${n}: empty prompt`);
  }

  for (const [n, s] of Object.entries(f.scorers)) {
    const targets = Number(!!s.meta.workers) + Number(!!s.meta.stages) + Number(s.meta.scopeMode === "task");
    if (targets !== 1) err(`scorers/${n}: needs exactly one of workers, stages, scopeMode: task`);
    for (const w of s.meta.workers ?? []) if (!workers.includes(w)) err(`scorers/${n}: unknown worker ${w}`);
    for (const st of s.meta.stages ?? []) if (!stages.has(st)) err(`scorers/${n}: unknown stage ${st}`);
    const labels: Obj[] = s.meta.labels ?? [];
    const pass = s.meta.passingScore ?? 1;
    if (labels.length < 2 || new Set(labels.map(l => l.value)).size !== labels.length || !labels.some(l => l.score >= pass) || !labels.some(l => l.score < pass)) err(`scorers/${n}: labels need 2+ unique values with a pass and a fail`);
    if (!s.body.trim()) err(`scorers/${n}: empty rubric`);
  }

  for (const suite of names(join(f.dir, "benchmarks"))) {
    const sy = parse(readFileSync(join(f.dir, "benchmarks", suite, "suite.yaml"), "utf8"));
    const files = names(join(f.dir, "benchmarks", suite, "tasks")).map(n => n.replace(/\.yaml$/, ""));
    for (const t of sy.tasks ?? []) if (!files.includes(t)) err(`benchmarks/${suite}: task ${t} has no file`);
    for (const t of files) if ((sy.tasks ?? []).filter((x: string) => x === t).length !== 1) err(`benchmarks/${suite}: task ${t} must appear once in suite.yaml`);
    for (const t of files) {
      const ty = parse(readFileSync(join(f.dir, "benchmarks", suite, "tasks", `${t}.yaml`), "utf8"));
      for (const r of ty.startingRepoRefs ?? []) if (!/@[0-9a-f]{40}$/.test(r)) err(`benchmarks/${suite}/${t}: startingRepoRefs need a 40-char SHA`);
    }
  }
  return errors;
}

/** "Skills: a, b" line in a stage prompt. */
export function stageSkills(f: Factory, stage: Obj): string[] {
  const text = promptText(f, stage);
  const m = /^Skills?:\s*([a-z0-9*-]+(?:,\s*[a-z0-9*-]+)*)\.?\s*$/im.exec(text);
  return m ? m[1].split(/,\s*/) : [];
}

export function promptText(f: Factory, stage: Obj): string {
  const p = stage.prompt;
  if (typeof p === "string") return p;
  if (p?.file) return readFileSync(resolve(f.dir, p.file), "utf8");
  return "";
}

/** What a worker reads to run one stage: scope, worker prompt, stage prompt, outputs, gates and edges. */
export function briefStage(f: Factory, name: string): string {
  const entry = stageIndex(f.factory.blueprint ?? {}).get(name);
  if (!entry) throw new Error(`Unknown stage "${name}". Stages: ${[...stageIndex(f.factory.blueprint ?? {}).keys()].join(", ")}`);
  const { stage, scope, path } = entry;
  const worker = stage.worker ?? scope.worker ?? f.factory.blueprint.worker;
  const out: string[] = [`# Stage: ${name}`, `Scope: ${path.join(" > ") || "root"}. Worker: ${worker}.`];
  if (stage.stages) {
    out.push(`This stage is a scope. Start at: ${edges(stage.start?.to).map(e => e.stage + (e.when ? ` (${e.when})` : "")).join("; ")}.`, `Stages: ${Object.keys(stage.stages).join(", ")}.`);
  } else {
    out.push("", "## Instructions", promptText(f, stage).trim());
    for (const s of stageSkills(f, stage)) out.push(`\nSkill: ${f.skills.includes(s) ? join(f.dir, "skills", s, "SKILL.md") : `${s} (installed skill)`}`);
  }
  if (stage.inputs) out.push("", "## Inputs", String(stage.inputs).trim());
  if (stage.outputs) out.push("", "## Outputs (report these; the edges read them)", String(stage.outputs).trim());
  for (const [g, gate] of Object.entries<Obj>(stage.gates ?? {}))
    out.push("", `## Gate: ${g}`, gate.when ? `Opens when: ${gate.when}` : "Opens always.", gate.prompt ? String(gate.prompt).trim() : "", gate.outputs ? `Needs: ${String(gate.outputs).trim()}` : "");
  out.push("", "## Next", ...edges(stage.to).map(e => `- ${e.stage}${e.when ? `: ${e.when}` : ""}`));
  out.push("", `After finishing, record the move: \`codepat factory stage <next-stage> key=value ...\`.`);
  return out.join("\n");
}

/** What the foreman reads when an automation fires. */
export function briefAutomation(f: Factory, name: string): string {
  const a = f.automations[name];
  if (!a) throw new Error(`Unknown automation "${name}". Automations: ${Object.keys(f.automations).join(", ")}`);
  const target = a.meta.stage ? briefStage(f, a.meta.stage) : "";
  const worker = f.workers[a.meta.worker ?? Object.keys(f.workers).find(w => f.workers[w].meta.workerRole === "foreman")!];
  return [`# Automation: ${name}`, a.body.trim(), "", "## Foreman instructions", worker.body.trim(), target && `\n${target}`].filter(Boolean).join("\n");
}
