# Taskman

## Role and intended authority

Taskman at `~/Projects/elixir/taskman` is intended to be the local high-level task-management system.
Its intended domain includes Projects, Lists, Tasks, relationships, lifecycle, and durable references
to agent sessions. Its product specification explicitly keeps task completion under human control.

Taskman is a task and session-reference layer, not an embedded agent runtime. Orca remains responsible
for workspace and runtime orchestration. This is the intended system boundary; Taskman's current
implementation is not yet capable of serving as the operational system of record.

## Current implementation boundary

As of 2026-07-22, Taskman supports only:

- listing projects;
- creating a project with a name and directory;
- selecting a project and showing its direct tasks, without lists;
- creating a task with only a name.

Lists, meaningful task attributes and lifecycle management, and an agent-facing management interface
are not implemented. Taskman is therefore not yet usable for real task storage or management in this
orchestration ecosystem. Re-check its repository and running behavior before treating any additional
feature as available.

Until this boundary changes:

- use repository-local `br` for bounded executable work;
- identify high-level or long-running work as Taskman-level, but ask the operator where it should be
  recorded;
- do not automate Taskman's web UI or interact with its database as a substitute for a supported interface.

## Intended use once operational

- outcomes whose importance extends beyond a short repository execution cycle, including
  cross-repository work;
- real-world or project-level commitments;
- human priority and lifecycle decisions;
- relationships between durable tasks;
- linking agent work attempts to the task they support.

## Enduring exclusions

- every small implementation step inside one agent session;
- transient agent coordination or file ownership;
- live terminal, browser, or execution state;
- treating an agent session ending as proof that a task is complete.

## Agent-backend direction

Taskman's current design documentation selects Auggie through ACP as the planned agent backend. Treat
that selection as provisional: it will probably be replaced by Orca, which already owns workspace and
agent-runtime orchestration. Neither backend should be treated as an implemented Taskman capability
until the direction is explicitly decided and delivered.

## Required CLI

Taskman needs a first-class local CLI before it can participate safely in agent workflows. The CLI
should let humans and agents manage projects, lists, and tasks without browser orchestration or direct
database access. Its exact contract remains to be designed, including stable identifiers,
machine-readable output, validation and errors, supported operations, and human gates.

## Human gates

The operator controls task priority, lifecycle transitions, acceptance into Done, and creation of
high-level commitments unless those actions are explicitly delegated.

## Open integration questions

- What minimum project, list, and task operations the first CLI must expose.
- How the CLI should preserve human-controlled lifecycle transitions.
- How and when Orca should replace the documented Auggie ACP direction.
- How Taskman tasks should reference Orca workspaces or orchestration runs without becoming the runtime.
- Whether and how a Taskman task should map to one or more repository-local `br` issues.
- Which task events should eventually trigger discovery without silently changing task state.
