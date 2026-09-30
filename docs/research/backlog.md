# Research backlog

Executable research should be represented by `br` issues. This file groups the durable questions so
they remain discoverable even when individual issues are completed or replaced.

## Near term

- The operator wants Taskman to become usable for repository execution in place of `br`.
  The next migration prerequisite is multiple configured hosts and a repository host/Project
  binding shared by linked worktrees by default. A gitignored root file alone is insufficient.
  The operator accepted explicit host/Project ID binding in Git's common metadata directory.
  Separate clones retain independent choices; automatic Git URL association is excluded from
  this increment because users may track the same repository on different Taskman instances.
  Configuration migration and override semantics remain to be designed.
  Record deletion is not a migration prerequisite:
  Done and Will Not Do can retain completed and abandoned work. The accepted system boundary and
  agent lifecycle authority still need revisiting before actual migration.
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
