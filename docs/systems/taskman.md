# Taskman

## Role and authority

Taskman at `~/Projects/elixir/taskman` is the intended high-level, server-backed task system. It
owns Projects, Lists, Tasks, human priority, and human-controlled lifecycle. Orca owns agent runtime
and workspaces; `br` owns bounded repository execution. Agent Session integration and structured
cross-system linkage remain deferred. See [decision 0002](../decisions/0002-system-of-record-boundaries.md).

## Current implementation boundary

As reviewed on 2026-09-30, the checkout has an authenticated `/api/v1`, 0.2.0 CLI source, and a
bundled agent skill. The source CLI can list, show, create, and update Projects, including their
description, icon, and color; list, show, create, and rename nested Lists; and list, show, create,
update, and move Tasks. Tasks
support Project/List location, same-Project parent-child hierarchy, title, description, priority,
optional due date-time, and explicit lifecycle changes. `tasks list` supports descendant inclusion,
status filtering, and sorting. Task comments can be appended and read through the browser, API, and
source CLI; the Task Activity tab currently shows the comment thread, not a history of Task edits.
Directed cross-Project blocking links can be inspected, added, and removed, with cycle and
parent-child direction validation. Moving a Task to Done with unresolved direct blockers requires
confirmation or an explicit override. Global `tasks search` matches ID/title terms across Projects
and all statuses, optionally limits to one Project, and returns up to 20 navigation summaries.
Help, JSON output, Bash/Fish completions, onboarding, authenticated configuration, and skill
installation are available. The full command inventory and evidence are in
the [Taskman and `br` capability map](../research/taskman-br-capability-map.md).

The source defines a supported agent-facing interface. Ordinary API commands require a running
backend and API key. On 2026-09-30, `mix do escript.build + escript.install --force` rebuilt the
generated, Git-ignored `./taskman` and replaced the PATH `taskman`. Both report 0.2.0, are byte
identical, and pass help checks for search, blocking show/add/remove, and Done confirmation options.
The installed skill was refreshed from the current bundle and verified identical through both
agent projections, including blocking and search guidance. Verify connection and identity before
operational writes. No authenticated API request was exercised in this refresh. Never use the browser
UI or database as an agent-side substitute for the supported interface.

## Operating contract

- Use exact IDs from Taskman responses; do not infer a Project from the current directory. Projects
  are name-only in the current design, without a primary-directory field.
- For all Tasks in a Project, include descendants:
  `taskman tasks list --project <id> --include-descendants --json`. The default lists only direct
  Project or List Tasks.
- Use `--json` for automation. Successful stdout contains one `data` envelope; failures and
  diagnostics are on stderr. CLI status 7 means authentication is missing, rejected, or forbidden.
- Inspect a resource before mutating it. Project priority and Task lifecycle decisions remain with
  the operator unless explicitly delegated. Completion of agent work never marks a Task Done.
- Read the Task or its thread before posting a comment. The source CLI provides
  `tasks comments list/add --project <id> <task-id>` and `tasks show --include-comments`.
  `--author-name` changes only the display label; authentication selects the posting account.
  Comments record discussion and do not authorize lifecycle changes.
- Search returns IDs and summaries, not full details. Use `tasks search <query> [--project <id>]`
  to find a Task, then `tasks show --project <id> <task-id>` before mutation. It does not search
  descriptions or comments and has no pagination or advanced filters.
- In `tasks blocks add/remove --project <id> <task-id> --target <id>`, the named Task is the blocker
  and `--project` is its Project; the target may belong to another Project. Inspect both endpoints
  and verify the edge with `tasks blocking show`. Done confirmation and force override require
  separate human lifecycle authority; the force option requires explicit override authority.
- The source CLI has no Project/List/Task deletion or Agent Session commands. Blocking link removal
  is implemented. Do not infer record deletion or Agent Session capabilities from
  the product specification.

## Intended use

- outcomes whose importance extends beyond a short repository execution cycle, including
  cross-repository and real-world commitments;
- human priority and lifecycle decisions;
- Project/List organization and Task work breakdown;
- explicit prerequisites and future references to the bounded execution that supports a Task.

Do not use Taskman for every small implementation step, transient agent coordination, terminal or
browser state, or automatic acceptance when an agent run ends.

## Open integration questions

- Whether dependency-aware discovery and graph inspection are useful alongside the delivered
  blocking links. Relates to is deferred beyond the MVP; Project/List/Task deletion with safeguards
  is next in the product roadmap, but is not a prerequisite for the operator's proposed repository
  tracking replacement. Multiple configured hosts and a clone-local binding shared across linked
  worktrees are the next migration prerequisite; see the capability map's migration direction.
- Which Taskman discovery, evidence, and assignment features are justified for high-level work; see
  the [prioritized gaps](../research/taskman-br-capability-map.md#important-taskman-gaps-relative-to-br).
- How Taskman Tasks should reference `br` issues and Orca workspaces or attempts with qualified
  identifiers, without copying mutable state or propagating completion automatically. The
  [cross-system linkage proposal](../research/cross-system-linkage-metadata.md) remains provisional.
- Which agent integration model will replace the superseded Auggie ACP direction. The Taskman
  roadmap requires a separate design gate before implementation.
