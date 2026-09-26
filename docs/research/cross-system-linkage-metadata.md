# Minimal cross-system linkage metadata

**Status:** Proposed; not accepted integration guidance  
**Reviewed:** 2026-08-01  
**Tracked work:** `orch-cross-system-links-dw2`

## Question

How can a future Taskman Task, repository-local `br` issues, and Orca workspaces or Runs refer to
one another without copying mutable state or allowing runtime completion to bypass human control?

This proposal defines identifiers and edge semantics only. Current interfaces do not support the
whole contract, so it is not authorization to implement synchronization.

## Capability refresh

The 2026-08-01 observations below are a historical design snapshot. For the current Taskman CLI,
skill, and `br` surfaces, see the [2026-09-26 capability map](taskman-br-capability-map.md). Taskman
now has an authenticated API and CLI, but the proposed qualified external-reference and
reconciliation contract remains unimplemented.

### Taskman

The Taskman checkout reviewed on 2026-08-01 at `~/Projects/elixir/taskman` had an applied
GitButler review stack whose newest commit was `7ab7a7e220f341747189f9f392a5e6cae7eed012`.
That checkout implemented Project-scoped Task lookup and editing for title, description, lifecycle status, priority, and
optional due date-time. The focused context and LiveView suite passed with 35 tests on 2026-08-01.

That capability was not on the checkout's upstream base. At that time the router exposed only
browser LiveView routes, the schema had no Lists, relationships, or Agent Session records, and no
supported CLI or API existed. Taskman was therefore unsuitable as an operational integration
target at that time. Its integer Task ID was locally useful, but no durable Taskman-installation
identifier or qualified external-reference contract existed.

### `br`

`br` 0.2.19 exposed exact string issue IDs and repository-local dependency and lifecycle state.
Those IDs must be qualified by repository identity: an issue prefix alone is not a global namespace.
`br` remains authoritative for execution state, not the high-level commitment or runtime attempt.

### Orca

The live Orca 1.4.162 runtime was ready on 2026-08-01. Its command schema exposed durable
Orca project, repository, setup, worktree, orchestration Run, Task, dispatch, and message IDs.
Worktree IDs use the full `<repo-id>::<path>` address and are meaningful only with the owning Orca
server or environment. Terminal handles and browser references are transient and are not linkage
identifiers.

The worktree interface could store one numeric generic issue link or a dedicated Linear issue
link. Orchestration Run and Task creation had no qualified external-reference field. Automation
`TaskSourceContext` selected provider data and was not a general Taskman/`br` linkage contract.
Consequently, neither the generic issue field, an Orca comment, nor an orchestration specification
should be overloaded with the proposed metadata.

## Proposed locator

Every external reference uses the same conceptual locator:

```text
system: taskman | br | orca
scope: stable identity of the owning installation, repository, or Orca environment
kind: task | issue | worktree | run
id: exact opaque identifier issued by the owning system
```

Rules:

- Treat all four fields as opaque comparison data; never derive one system's ID from another.
- `scope` must survive local path changes. Prefer a configured installation/environment ID or
  canonical repository identity. A filesystem path may be a discovery hint but is not sufficient
  scope.
- A Taskman locator uses the Task ID issued by Taskman and a future stable Taskman-instance scope.
- A `br` locator uses the exact issue ID and the repository identity that owns `.beads`.
- An Orca locator uses a durable Orca environment/server scope plus the exact full worktree ID or
  Run ID. Do not use `runtimeId`, terminal handles, branch names, display names, or paths alone.
- Providers must not reuse an identifier within a scope. If reuse is possible, the provider must
  add an immutable generation value before the locator can be accepted.

## Proposed relationship ownership

Store each edge once, on the object whose owning system is responsible for the relationship:

| Owning object | Relationship | Target | Cardinality |
| --- | --- | --- | --- |
| Taskman Task | `execution` | `br` issue or Orca Run | zero to many |
| Taskman Task | `workspace` | Orca worktree | zero to many |
| `br` issue | `attempt` | Orca Run | zero to many |
| `br` issue | `workspace` | Orca worktree | zero to many |

Taskman owns which bounded executions contribute to a commitment. `br` owns which runtime attempts
were made for a repository issue. Orca continues to own Run, orchestration Task, dispatch, terminal,
and worktree state; a link never imports that state into Taskman or `br`.

Do not mirror an edge in both systems merely to make reverse lookup convenient. A consumer may build
a derived reverse view by querying edge owners, but that view is cache or index data and must name
its source. If repeated retrieval cost later justifies a cross-system index, specify its refresh,
staleness, and repair behavior separately.

An execution may have no Taskman parent, and a Taskman Task may link directly to an Orca Run when no
repository issue is warranted. When both Taskman and `br` links exist, the Taskman Task points to the
`br` issue and the issue points to its Orca attempts; a duplicate direct Taskman-to-Run edge is
unnecessary unless it represents a distinct direct execution.

## Missing and deleted targets

Resolution has four outcomes:

- `resolved`: the owning system confirms the exact locator;
- `missing`: the owning system confirms that the locator no longer exists;
- `unavailable`: the owning system cannot currently be queried;
- `ambiguous`: the scope is absent or no longer identifies exactly one owner.

Only `resolved` permits navigation or state display. `unavailable` must not be reported as missing.
Deleting a target never cascades into another system and never causes automatic relinking by title,
path, branch, or display name.

The edge owner may retain a tombstone containing the locator, a non-authoritative last-known label,
and the time resolution first reported `missing`. A person explicitly removes or replaces the edge.
This preserves provenance without pretending that the target or its mutable state still exists.

## Lifecycle and human gates

- An Orca Run or dispatch completing records an attempt outcome only. It does not close a `br`
  issue or change a Taskman Task.
- Closing a `br` issue records completion of bounded repository work only. It does not mark a
  Taskman Task Done.
- Taskman lifecycle and priority remain human-controlled. A person reviews linked execution
  evidence and explicitly selects Done or Will Not Do.
- Cross-system writes, including creating or removing links, require idempotency keys, structured
  errors, and explicit authorization appropriate to the owning system.
- Reconciliation may report disagreement, missing evidence, or stale links. It must not repair
  authoritative lifecycle state merely to make systems agree.

## Rejected shortcuts

- **Copy titles, statuses, or completion flags:** duplicates mutable authority and becomes stale.
- **Use local paths as identity:** paths change and do not distinguish installations or hosts.
- **Use Orca terminal handles:** handles are live routing addresses, not durable attempt identity.
- **Put foreign IDs in descriptions, comments, or orchestration specifications:** text is not a
  validated, queryable contract and invites accidental edits.
- **Reuse Orca's numeric generic issue link:** it cannot represent qualified string `br` IDs or
  distinguish Taskman instances.
- **Synchronize completion automatically:** conflates runtime outcome, repository execution, and
  human acceptance.

## Required capability before implementation

1. Taskman's supported CLI/API is verified against the intended backend and gains stable instance
   scope, qualified external-reference fields, idempotent link writes, and explicit human lifecycle
   gates. Exact Task IDs and machine-readable reads already exist in the checkout.
2. `br` exposes a supported structured reference field, or a separately accepted repository-owned
   mapping mechanism, for Orca attempt and workspace locators.
3. Orca exposes a qualified source-reference field on Runs or another durable attempt object if
   reverse lookup from runtime state is required.
4. A bounded experiment verifies create, read, missing-target, unavailable-owner, deletion,
   one-to-many, retry, and duplicate-write behavior without lifecycle propagation.
5. The operator accepts the resulting write ownership and reconciliation policy in a decision
   record before the proposal becomes current integration guidance.
