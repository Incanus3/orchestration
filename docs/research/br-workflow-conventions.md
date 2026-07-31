# Minimal `br` workflow conventions

**Status:** Accepted as evaluation evidence; current practice is owned by the [`br` system profile](../systems/br.md)  
**Date:** 2026-07-31  
**Decision:** [0008: Adopt minimal `br` workflow conventions](../decisions/0008-minimal-br-workflow-conventions.md)  
**Tracked work:** `orch-evaluate-br-conventions-fzs`

## Outcome

The operator accepted the proposed package with a clarified significance threshold: meaningful
learnings, decisions, conclusions, guidance changes, evidence syntheses, and other relevant results
worth keeping beyond the current work must be persisted in their correct canonical owners under
`docs/`, outside `docs/handoffs/`. `br` retains executable task state and compact evidence; handoffs
retain only the short-lived resume delta. The
[persistence policy](../foundations/persistence-policy.md) owns that broader rule, and the
[`br` system profile](../systems/br.md) owns current task-tracking practice.

## Evidence

The [session knowledge-capture v0 trial](../experiments/session-knowledge-capture-v0.md) exercised
repository task state across five materially different runs and several post-run repairs:

- `br` preserved bounded work, dependencies, claims, and completion evidence while Markdown
  remained authoritative for durable knowledge and accepted practice.
- Fresh sessions recovered the relevant issue through indexed repository context without scanning
  the entire task store.
- Explicit acceptance criteria and specific close reasons made completed work independently
  inspectable.
- A human gate in an issue description successfully prevented changes to an external skill
  repository until authorization was provided.
- Ready-work discovery proved useful, but the operator retained control over which ready item to
  start.
- No evidence required a repository-specific template engine, automated gate policy, custom status,
  epic hierarchy, or feature issue type.

Repository practice at the 2026-07-31 evaluation checkpoint reinforced that result. The workspace
then contained 14 issues: all used `task` or `bug`; dependencies expressed execution ordering; issue
descriptions carried acceptance criteria and occasional human gates; and closed issues recorded
concrete outputs and verification in their close reasons. At that checkpoint,
`.beads/config.yaml` configured only the `orch` prefix, with no repository policy file or custom
workflow configuration.

At that checkpoint, installed `br` 0.2.16 supported machine-readable discovery, atomic claims,
dependencies, comments, dedicated close operations, labels, deferral, and richer optional policy or
gate mechanisms. Tool availability alone is not evidence that those richer mechanisms would improve
this repository.

The historical Notes conversation
`~/Notes/Pocitace/AI/tools/beads-skill-configuration-conversation.md` supports one intent decision:
surface ready work proactively, but do not start it without operator selection. It is not evidence
of current `br` behavior; installed help and live repository state supply that evidence.

## Evaluated conventions

### 1. Admission and selection

Create or refine an issue when work is actionable and spans meaningful steps, dependencies, or
sessions. Do not create an issue for routine narration, a non-actionable observation, or a trivial
step whose state has no recovery value.

Use `br ready --json` to discover unblocked candidates. Readiness means eligible for selection, not
authorized to start. The operator chooses among meaningful alternatives unless the request already
selects an exact issue or workstream.

### 2. Issue types

Use only:

- `task` for implementation, documentation, research, experiments, verification, and other bounded
  work;
- `bug` for observed behavior that contradicts an intended or documented contract.

Express the kind of task through its title, acceptance criteria, and optional labels. Introduce
`feature`, `epic`, or another type only after repeated work demonstrates a distinct lifecycle or
required behavior that `task` cannot represent.

### 3. Labels

Labels are optional discovery facets, not workflow controls.

- Reuse an existing lower-case label when it materially improves filtering or grouping.
- Use the smallest useful set; a subject or system facet and a work-kind or risk facet are usually
  sufficient, but do not add labels merely to fill those categories.
- Do not encode status, priority, ownership, gates, or completion in labels; those have dedicated
  fields or issue text.
- Do not establish a closed vocabulary yet. Add a label only for an observed retrieval need, and
  consolidate synonyms when encountered.

Examples from current practice include subject facets such as `orca` and `br`, work-kind facets such
as `research`, `experiment`, and `workflow`, and risk facets such as `reliability`.

### 4. Gates and blockers

Use the smallest mechanism that preserves the real constraint:

- dependency edges for executable prerequisite work;
- an explicit `Human gate:` paragraph in the issue description for authorization, intent,
  acceptance, priority, or consequential external action;
- `blocked` when work cannot proceed because of a current dependency, human gate, unavailable
  environment, or external prerequisite;
- comments or durable documents for evidence explaining the blocker.

Do not add a repository policy file, automated gate, approval label, or custom gate state until a
repeated failure shows that the explicit mechanism is insufficient. Never treat technical
readiness, passing verification, or a closed dependency as satisfying a human gate.

### 5. Workflow states

Use this lifecycle:

```text
open --claim--> in_progress --close--> closed
  \                  /
   \----> blocked <-/
             |
             +----resume----> open or in_progress
```

- `open`: unstarted work; it may be ready or dependency-blocked.
- `in_progress`: actively owned work, entered through an atomic claim when practical.
- `blocked`: started or selected work that currently cannot proceed.
- `closed`: acceptance criteria are satisfied or an explicit terminal reason is recorded, entered
  with the dedicated close command.

Return blocked work to `in_progress` when work resumes. Use `deferred` only when a real future date
controls eligibility, not as a synonym for parked, low-priority, or awaiting operator selection.
Do not introduce `rework`, review states, or repository-specific status groups without observed need.

### 6. Issue content and completion evidence

Every material issue should state:

- a concrete outcome in the title and description;
- acceptance criteria sufficient to tell when the issue is done;
- dependencies and human gates that affect execution;
- links to canonical specifications, decisions, experiments, or handoffs when those artifacts own
  necessary context.

Persist meaningful learnings, decisions, conclusions, guidance changes, evidence syntheses, and
other relevant results worth keeping beyond the current work in their correct canonical owners
under `docs/`, outside `docs/handoffs/`. Use issue comments for compact execution evidence that
helps another session resume or verify the issue without duplicating canonical documents.

Close with a specific reason that names:

1. the completed output or behavior;
2. the verification performed;
3. any unresolved limitation or tracked follow-up.

A useful form is:

```text
Completed: <output or behavior>; verified <checks or evidence>; follow-up <issue ID or none>.
```

The wording is guidance, not a mandatory template. Close reasons may be shorter when the issue
already links complete evidence, but must remain independently meaningful. Run
`br sync --flush-only` and keep the resulting `.beads` change with the repository changes that
satisfy the issue.

## Rejected alternatives

- **A type for each work kind:** current research, documentation, experiments, and implementation
  share the same bounded execution lifecycle; labels and acceptance criteria already distinguish
  them.
- **A controlled label taxonomy now:** the small issue population does not demonstrate enough
  retrieval failures to justify migration or enforcement.
- **Automated policy and gate enforcement:** existing dependency and explicit human-gate behavior
  worked in the trial, while no repeated bypass failure was observed.
- **More workflow states:** current work is explainable with open, in-progress, blocked, and closed.
  Extra review or rework states would create transition rules without evidence of benefit.
- **Mandatory evidence templates:** close reasons vary appropriately with the work. The stable need
  is specific output and verification evidence, not identical formatting.
- **Starting the highest-ranked ready issue automatically:** readiness is discovery evidence, not an
  operator priority or authorization decision.

## Adoption boundary

Decision 0008 accepted the evaluated package and its broader persistence clarification. Current
operational rules are maintained in the `br` system profile rather than this evidence document.
No configuration, templates, or automated enforcement were added. Track those only after a concrete
repeated failure demonstrates a need.
