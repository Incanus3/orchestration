# Taskman

## Role and authority

Taskman at `~/Projects/elixir/taskman` is the intended high-level, server-backed task system. It
owns Projects, Lists, Tasks, human priority, and human-controlled lifecycle. Orca owns agent runtime
and workspaces; `br` owns bounded repository execution. Agent Session integration and structured
cross-system linkage remain deferred. See [decision 0002](../decisions/0002-system-of-record-boundaries.md).

## Current implementation boundary

As reviewed on 2026-09-26, the checkout has an authenticated `/api/v1`, a checkout-local `./taskman`
0.2.0 CLI, and a version-matched bundled agent skill. The CLI can list, show, and create Projects;
list, show, create, and rename nested Lists; and list, show, create, update, and move Tasks. Tasks
support Project/List location, same-Project parent-child hierarchy, title, description, priority,
optional due date-time, and explicit lifecycle changes. `tasks list` supports descendant inclusion,
status filtering, and sorting. Help, JSON output, Bash/Fish completions, onboarding, authenticated
configuration, and skill installation are available. The full command inventory and evidence are in
the [Taskman and `br` capability map](../research/taskman-br-capability-map.md).

This is now a supported agent-facing interface in the checkout. Its ordinary commands require a
running backend and API key. At review time, the `taskman` executable on PATH was still 0.1.0 and
the installed Taskman skill described that older command surface. The checkout-local 0.2.0 CLI
returned `authentication_required` on a Project-list read because no key was configured, so no
live Taskman resource operation was verified. Use the version-matched CLI and skill and verify
connection and identity before operational writes. Never use the browser UI or database as an
agent-side substitute for the supported interface.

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
- The CLI currently has no Task relationship commands beyond parent-child hierarchy, no deletion,
  and no Agent Session commands. Do not infer those capabilities from the product specification.

## Intended use

- outcomes whose importance extends beyond a short repository execution cycle, including
  cross-repository and real-world commitments;
- human priority and lifecycle decisions;
- Project/List organization and Task work breakdown;
- future explicit relationships and references to the bounded execution that supports a Task.

Do not use Taskman for every small implementation step, transient agent coordination, terminal or
browser state, or automatic acceptance when an agent run ends.

## Open integration questions

- When and how the current relationship plan will deliver Relates to and Blocks / Blocked by through
  UI, API, CLI, and skill.
- Which Taskman discovery, evidence, and assignment features are justified for high-level work; see
  the [prioritized gaps](../research/taskman-br-capability-map.md#important-taskman-gaps-relative-to-br).
- How Taskman Tasks should reference `br` issues and Orca workspaces or attempts with qualified
  identifiers, without copying mutable state or propagating completion automatically. The
  [cross-system linkage proposal](../research/cross-system-linkage-metadata.md) remains provisional.
- Which agent integration model will replace the superseded Auggie ACP direction. The Taskman
  roadmap requires a separate design gate before implementation.
