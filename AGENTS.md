# Repository guidance

## Purpose

This repository is the control plane for improving human-agent working systems. It curates
knowledge about the surrounding tools, defines workflows and loop contracts, records decisions and
experiments, and may own reusable skills, scripts, plugins, templates, and evaluators.

It does not replace the systems it coordinates. The short boundary summary below routes work;
[decisions 0002](docs/decisions/0002-system-of-record-boundaries.md) and
[0009](docs/decisions/0009-registered-repository-task-tracking.md) define authority and registered-repository routing;
the indexed system profiles own current operational detail. Notes remains the source library,
Taskman tracks this repository's commitments, tasks, status, dependencies, progress, and verification
evidence.
Orca owns workspaces and agent runtime orchestration. Use the authenticated Taskman CLI; consult its system profile for capability and access checks. The Agents repository owns the
global skillset manager, named skill collections, and their agent exposure state.

## Start here

1. Read [INDEX.md](INDEX.md) for the repository map.
2. On `$status [workstream]` or `$resume [workstream]`, resolve the workstream through
   [docs/handoffs/INDEX.md](docs/handoffs/INDEX.md) before following its durable references.
3. Read [docs/INDEX.md](docs/INDEX.md) and follow only the index relevant to the task.
4. Read [tools/INDEX.md](tools/INDEX.md) before adding or changing executable tooling.
5. Resolve this repository's Taskman Project with `taskman repo show --json` before tracking work.
   Missing or invalid binding, failed lookup, authentication failure, or backend outage must stop
   affected tracking operations. Report the configuration or access problem; do not use another queue.

Do not load the whole knowledge base by default. Follow indexes to the smallest sufficient context.

## Supported work

Agents may inventory and synthesize resources, document systems, design and test workflows, record
decisions, run bounded experiments, implement repository-owned tools, and evaluate proposed process
changes. Keep facts, proposals, experiments, and accepted practices clearly distinguished.

A **material session** creates or changes durable artifacts, decisions, task state, or multi-step
work. **Consequential work** can cause meaningful rework, external effects, security or data risk, or
a change to canonical practice. Use these meanings when applying persistence and verification rules.

## Persistence and navigation

- Follow the [session lifecycle](docs/workflows/session-lifecycle.md) for every material session,
  from orientation and task bounding through verification and closeout.
- Persist meaningful learnings, decisions, conclusions, guidance changes, and other relevant
  information worth keeping beyond the current work in their canonical owners under `docs/`,
  outside `docs/handoffs/`. Reserve Taskman for task records and handoffs for short-lived
  resume delta; do not copy chat transcripts.
- Treat meaningful new learning, decisions, research progress, and workflow or tooling changes as an
  implicit trigger for the [knowledge-capture workflow](docs/workflows/knowledge-capture.md). Run it
  as part of the current work without waiting for a separate request; it is not a scheduled loop.
- Keep short-lived resume state in `docs/handoffs/`; treat it as an operational delta, not durable
  authority, and remove it when the workstream finishes.
- Record authorized follow-up work and broader commitments in Taskman using a verified current
  CLI and backend, as described in its system profile.
- Update a curated content directory's `INDEX.md` whenever its files or child directories change;
  generated operational state is exempt.
- Keep index entries to one grep-friendly line: link, purpose, and when to use it.
- Prefer updating an existing canonical document over creating a competing one.
- Mark superseded guidance explicitly and preserve important rationale in a decision record.
- Follow [docs/foundations/persistence-policy.md](docs/foundations/persistence-policy.md) at session closeout.

## Delegation and human control

- Delegate bounded, independent work with a clear output, allowed actions, and acceptance criteria.
- Give each writable artifact one owner; isolate concurrent implementation work when collision is possible.
- For consequential work, separate the maker from the verifier and require artifact-based evidence.
- Keep the repository operator in control of priorities, scope expansions, irreversible or external
  actions, and promotion of experimental workflows into canonical practice.
- Keep authored guidance person-agnostic: express authority through roles such as requester,
  operator, maintainer, and reviewer rather than names or personal identifiers.
- Escalate uncertainty that changes intent or blast radius; do not silently choose on the user's behalf.

See [docs/workflows/delegation-and-verification.md](docs/workflows/delegation-and-verification.md).

## Work tracking and version control

- Use Taskman to track repository work, status, dependencies, progress, and verification evidence
  under decision 0009.
  Read the Taskman CLI skill and system profile before operations. Keep endpoint names, Project IDs,
  and credentials in local configuration rather than repository guidance.
- Explicit assignment to a nonterminal Task permits bounded updates, evidence comments, and
  In Progress/In Review transitions after reading its thread and blockers. Done/Will Not Do,
  reopening, blocker overrides, and material scope or priority changes require operator decisions.
- Taskman has no atomic claim; coordinate ownership before concurrent work. A status transition
  does not establish exclusive ownership.
- Import preserves source history and recorded state; it grants no execution, reopening, completion,
  priority, or scope authority. Read the current Task, thread, blockers, and operator authorization.
- Before the first version-control operation, run `but status --json`. If it identifies a
  workspace, use `but` for version-control operations. Otherwise use Jujutsu when `.jj/` exists,
  and Git only as the fallback.
- Do not create internal-tool-named documentation paths. Put project design specifications under
  `docs/specs/` if that category is introduced.

## Environment guidance

- When working inside Orca, prefer its embedded browser for browser inspection and interaction.
- Before starting, handing off to, supervising, or monitoring an agent through Orca, read
  [docs/systems/orca.md](docs/systems/orca.md).
- Prefer an available `sol` model at `high` reasoning effort for planning and design; use `xhigh`
  when the work warrants deeper reasoning. Use `sol` at `medium` or `high` for substantive
  implementation and verification, and `luna` at `max` for routine tasks. Reserve `astra` for
  demanding primary-agent work; reasoning effort above `low` is very expensive and needs a clear
  expected benefit. Avoid `sol` at `low` and `luna` below `max`. Follow an explicit operator
  choice; do not prompt solely because the active model differs from these preferences.
