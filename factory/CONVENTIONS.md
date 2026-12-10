# Factory conventions

This tree follows `docs/open-factory-spec/SPEC.md` (Open Factory Spec, MIT, by Warp). Read that first.

## Stage files

`factory/stages/<scope>/<stage>.md`, at most 350 words. Fixed layout:

```
# <Title>
<one line: what this station does>
## Inputs        what arrives, by name
## Procedure     numbered, imperative, short
## Boundaries    what this stage must never do
## Outputs       typed values the next transition reads, e.g. `verdict: accepted | revision_needed | human_decision_needed`
```

- No rules that apply to many stages: put those in a skill under `factory/skills/<name>/SKILL.md` and name the skill in the stage ("Skills: ...").
- Outputs are the contract. Every `to:` edge `when:` must read an output named in the stage.
- Review stages end with the three-way verdict. Unambiguous findings go back to the builder with their correction. Only ambiguous findings reach a human. At most 3 revision rounds; after that the foreman reports what is left. A small leftover is never a reason to drop a whole PR.
- Only the foreman talks to Patrick. Workers report to the foreman.
- Human gates are named: `scoping`, `approval`, `handoff`. A gate waits for a reply; INPUT_REQUIRED in Sokosumi.

## Blueprint

The blueprint lives in `factory.yaml`. Each loop is a nested scope (`feature-lab`, `onboarding-ux`, `visual-design`, `app-ux`, `maintenance`, `work`) with its own `start` and `stages`. Stage names are globally unique: prefix them with the scope (`onboarding-ux-fix`). Stage prompts are `{ file: stages/<scope>/<stage>.md }`.

Workers: `foreman`, `builder` (Claude), `reviewer-standards` (Codex, falls back to Claude), `reviewer-spec` (Claude), `reviewer-visual` (Claude), `qa-browser` (Claude with chrome-devtools), `ops`.

Run `codepat factory validate` after every change. It checks the spec's cross-file rules and that every `Skills:` line names a real skill.

## Shared skills (already planned, name them, don't copy their text)

`loop-memory`, `herdr-delegation`, `screens-and-checks`, `preview-demo`, `evals-policy`, `privacy-rules`, `pr-writeup`, `merge-procedure`.

## Style

Short sentences, active voice, no vague qualifiers. Keep every rule and number from the source runbook; drop only repetition.
