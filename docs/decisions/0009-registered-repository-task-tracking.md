# 0009: Select Taskman for registered repository task tracking

**Status:** Accepted
**Date:** 2026-10-25

## Context

Taskman now provides named hosts, authenticated repository bindings shared by linked worktrees,
Tasks, nested Lists, comments and blocking links through its CLI. The operator accepted
registered-repository routing and bounded agent authority to update task records. Project-specific adoption,
import authorization, mappings, and completed verification evidence belong in the dated migration record.

[Decision 0002](0002-system-of-record-boundaries.md) previously assigned all bounded repository
task tracking to Beads. That division now creates a duplicate queue for migrated repositories.
Registration supplies context; it must not silently grant completion or external-action authority.

## Decision

- A valid `taskman repo show --json` binding selects Taskman for that clone's planning records,
  tasks, status, dependencies, progress, and verification evidence. Independent clones remain
  independently configurable. Global routing
  supersedes older Beads-selection text, including copies in stale linked worktrees.
- A successful unbound result retains the repository's existing tracker. Missing CLI, failed lookup,
  malformed/dangling bindings, authentication failures and server outages are not unbound results.
  Stop affected tracker operations; do not fall back to Beads or change the binding to bypass failure.
- Keep migrated Beads state as a read-only historical archive. Do not close, claim, export or sync it
  during normal delivery. Archive maintenance and publication/history cleanup remain separately scoped.
- Import and verify the authorized source work before creating the repository binding. Preserve
  source references and label imported status/evidence as historical; import does not authorize
  execution, reopening, completion, new scope, or priority changes. Keep endpoint names, Project IDs,
  and credentials in local configuration rather than generic guidance or system profiles.
- Explicit assignment to a nonterminal Task authorizes bounded updates within its agreed scope,
  evidence comments and explicit In Progress/In Review transitions after reading the Task, thread
  and blockers. Assignment does not authorize new commitments, material scope/priority changes,
  reopening terminal work, Done/Will Not Do, blocker overrides, deletion or consequential external
  actions. Those retain explicit operator decisions. Runtime events never complete work automatically.
- Taskman has no computed ready queue or atomic claim. Inspect direct blockers for eligibility
  (Done/Will Not Do blockers are resolved) and coordinate ownership before concurrent pickup.
- Durable knowledge remains in canonical documents, task state in the selected tracker, and resume
  delta in indexed handoffs. Preserve qualified source/target identities without duplicating live state.
  Public references may use a registered-context Task ID plus an exact repository-qualified source
  marker. Resolve the full host/Project from the valid binding and verify that exact Task's marker;
  reject collisions or missing markers without guessing another context. Report full resolved identity.
  Cross-Project links remain explicitly qualified. This avoids committing operator-local configuration.

This decision supersedes the task-tracking assignment in decision 0002 only for registered
repositories. [Decision 0008](0008-minimal-br-workflow-conventions.md) continues to govern Beads use
where selected. Decision acceptance alone does not authorize a Project, registration, import, or
instruction cutover; each migration requires its own operator-authorized scope and verification.

## Repository instruction scope

Orchestration's normal agent guidance, foundations and workflows use Taskman directly. They do not
carry alternative tracker procedures or general rules for other repositories. Missing registration,
invalid configuration or an unavailable backend stops affected operations until the Taskman context
is restored. Navigation and historical records retain migration provenance; they do not route
normal future work. General cross-repository routing remains an environment-level concern.

## Consequences and trade-offs

One writable tracker per registered clone avoids double entry and supports separate personal and
organization instances. It depends on CLI/backend availability; offline task tracking pauses
instead of creating a divergent local queue. Old worktrees need the global routing rule until
their checked-in guidance is refreshed. Discovery and ownership coordination remain more manual
than Beads; do not infer parity from status names.

Allowing assigned agents to record task progress avoids approval for every bookkeeping step.
Human acceptance remains necessary for terminal decisions. These rules are operating guidance,
not new API authorization enforcement, a lock service or Agent Session integration.

The [Taskman profile](../systems/taskman.md) owns generic capabilities and operating contracts.
The [migration record](../research/taskman-task-tracking-migration.md) preserves project-specific
mappings, completed verification, source custody, and references to the Tasks that own continuing
work. Actual pickup-to-review observation remains in Orchestration Task 46; reassess discovery,
concurrent ownership, and outage behavior there before expanding adoption or adding new mechanisms.
