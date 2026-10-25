# 0002: System-of-record boundaries

**Status:** Accepted  
**Date:** 2026-07-22

**Superseded in part:** [Decision 0009](0009-registered-repository-task-tracking.md) establishes
Taskman as the task tracker for repositories linked to a Taskman Project. The Beads task-tracking assignment below remains
current only where an explicitly unbound repository retains Beads as its selected tracker; migrated
Beads stores are read-only historical archives. Other authority boundaries remain intact.

## Context

The working system includes a general Notes repository, the developing Taskman application, the
local `br` task tracker, Orca, the Agents repository at `~/.agents`, and this repository. Without
explicit boundaries, agents may duplicate state, update the wrong system, infer nonexistent
synchronization, or treat runtime events as task completion.

## Decision

- **This repository** owns curated operating knowledge, workflows, loop contracts, experiments, decisions, and repository-owned tooling.
- **Notes** owns raw references, broad personal knowledge, and exploratory material not yet promoted here.
- **Taskman** tracks projects, commitments, and work in this repository: tasks, status, dependencies, and progress and verification evidence. People control priorities and lifecycle decisions.
- **`br`**, where selected in an explicitly unbound repository, tracks bounded tasks, dependencies, claims, status, and compact completion evidence; migrated stores retain only historical authority.
- **Orca** owns live project/workspace topology, terminals, browsers, agents, orchestration, and scheduled runtime behavior.
- **The Agents repository** owns the `skillset` implementation, named reusable skill collections,
  upstream lock metadata, activation aliases, and Codex or Claude Code exposure registrations.

Taskman's assignment describes authority, not authorization for an agent to create commitments or
change lifecycle state. Its current system profile records a supported authenticated CLI, subject
to version, credential, backend, and operation checks. Agents should use that interface when
authorized; they must not use the web UI indirectly or manipulate Taskman's database.

Cross-system links should reference stable identifiers and avoid copying mutable state. No system may
automatically mark another system's work complete until synchronization semantics, failure recovery,
and human gates are separately designed and accepted.

This decision is canonical for authority assignment. The files under `docs/systems/` own current
operational detail and dated capability observations. Root and foundation summaries are navigation
aids and defer to this decision and those profiles if wording diverges.

## Consequences

In an unbound Beads repository, an outcome may have a Taskman commitment, several `br` issues, and one or more Orca workspaces, while its
durable lessons live here and its source material remains in Notes. This is intentional layering, not
duplication, as long as each layer stores only its own authority. In a registered clone, Taskman owns
both commitments and repository tasks; an archived Beads issue must not become a second writable queue.

[Decision 0008](0008-minimal-br-workflow-conventions.md) clarifies that meaningful information worth
retaining beyond current execution belongs in canonical documentation rather than only in `br`
comments or close reasons.

Integrations begin read-only when possible. Writes across boundaries require explicit ownership,
idempotency, error handling, and a decision about which human checkpoints remain.

## Revisit when

Taskman exposes stable integration interfaces, `br`/Orca orchestration develops a tested mapping, or
manual trials demonstrate that the current boundary causes recurring loss or double entry.
