# Research backlog

Actionable research should be represented by Taskman Tasks. This file groups the durable questions so
they remain discoverable even when individual issues are completed or replaced.

## Near term

- Taskman now tracks repository work in the migrated projects. Named hosts and authenticated
  repository-to-Project bindings shared by linked Git worktrees are implemented; those migration
  prerequisites are complete. Evaluate actual pickup-to-review use and remaining discovery or
  coordination friction before adding mechanisms. The
  [accepted tracking decision](../decisions/0009-registered-repository-task-tracking.md) owns authority;
  the [completed migration record](taskman-task-tracking-migration.md) preserves verified cutover
  evidence and source-qualified Task references. Orchestration Task 46 owns continuing workflow
  evaluation; Qwazar Task 84 owns imported-scope overlap review. Their current state belongs in Taskman.
  The [dated capability map](taskman-br-capability-map.md) preserves the earlier prerequisite assessment.
- Taskman now delivers **Blocks / Blocked by**, the **Done** warning, and global ID/title search.
  `tasks list` already supports repeated `--status` filters. The
  [current comparison](taskman-br-capability-map.md#important-taskman-gaps-relative-to-br) keeps
  dependency-aware discovery, graph inspection, broader search, Task-change history, and structured
  references visible as remaining gaps. **Relates to** stays beyond MVP. Verify a
  rebuilt CLI against the intended authenticated backend before operational use. Both local 0.2.0
  executables have been rebuilt, verified byte identical, and checked for blocking, search, and Done
  confirmation help. The installed skill has been refreshed and verified against the source bundle.

## After manual workflow evidence

- Determine which stable, deterministic knowledge-capture or retrieval checks merit a reusable skill
  or script without turning the workflow into scheduled execution.
- Compare direct Orca agent handoffs with supervised orchestration for bounded research and implementation.
- Define when an independent verifier should be mandatory and what evidence packet it receives.
- Explore a read-only morning discovery brief across Taskman, `br`, Orca, and repository state.

## Later integration questions

- Validate the proposed [cross-system linkage metadata](cross-system-linkage-metadata.md) after
  Taskman and Orca expose the required qualified-reference interfaces, then decide whether to accept
  its ownership and reconciliation contract.
- Re-evaluate the documented Auggie ACP agent-backend direction and design Orca's role before implementing agent-session integration.
- Decide whether Taskman should link Orca workspaces, agent sessions, or only stable result references.
- Define event and synchronization semantics before any bidirectional Taskman/`br` integration.
- Establish observability for duration, cost, retries, acceptance, and human intervention before unattended loops.
- Define security and permission tiers for connectors, browser actions, external writes, and destructive operations.

## Selection rule

Choose research that unblocks a concrete decision or reduces a known workflow risk. Do not research
tools merely because they are novel; state the decision the evidence is expected to improve.
