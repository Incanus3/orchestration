# Taskman

## Role and authority

Taskman at `~/Projects/elixir/taskman` is intended to be the local high-level task-management system.
It owns Projects, Lists, Tasks, relationships, lifecycle, and durable references to agent sessions.
Its product specification explicitly keeps task completion under human control.

Taskman is a task and session-reference layer, not an embedded agent runtime. Orca remains responsible
for workspace and runtime orchestration.

## Use Taskman for

- work that matters across multiple sessions or repositories;
- real-world or project-level commitments;
- human priority and lifecycle decisions;
- relationships between durable tasks;
- linking agent work attempts to the task they support.

## Do not use Taskman for

- every small implementation step inside one agent session;
- transient agent coordination or file ownership;
- live terminal, browser, or execution state;
- treating an agent session ending as proof that a task is complete.

## Observed maturity snapshot

As of 2026-07-22, the application foundation is complete and Projects/basic Tasks are in progress.
The planned Agent Session integration currently targets Auggie through ACP; broader Orca integration
is a future design question, not a present capability.

This is dated research context, not a durable capability guarantee. Agents should re-check current
Taskman documentation and running behavior before relying on maturity, APIs, or automation hooks.

## Human gates

Jakub controls task priority, lifecycle transitions, acceptance into Done, and creation of high-level
commitments unless he explicitly delegates those actions.

## Open integration questions

- How Taskman tasks should reference Orca workspaces or orchestration runs without becoming the runtime.
- Whether and how a Taskman task should map to one or more repository-local `br` issues.
- Which task events should eventually trigger discovery without silently changing task state.
