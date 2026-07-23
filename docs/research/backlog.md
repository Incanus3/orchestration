# Research backlog

Executable research should be represented by `br` issues. This file groups the durable questions so
they remain discoverable even when individual issues are completed or replaced.

## Near term

- Define the minimum Taskman CLI contract needed for agent-safe management of projects, lists, and tasks before treating Taskman as an operational system of record.
- Define the minimal metadata connecting a Taskman task, one or more `br` issues, and an Orca workspace without duplicating their state.
- Evaluate useful `br` issue types, labels, gates, and evidence templates for this repository.

## After manual workflow evidence

- Validate Orca agent-first worktree creation, returned terminal handles, and stale-handle recovery
  across configured and unconfigured terminal layouts in a disposable repository
  (`orch-validate-orca-agent-handle-recovery-uu8`).
- Validate Orca message, task, gate, and dispatch persistence and stale-dispatch rejection across a
  runtime restart and controlled retry (`orch-validate-orca-orchestration-restart-hal`).
- Validate disabled-first automation creation, precheck skips, existing-workspace session reuse,
  fresh-session fallback, missed-run grace, and rerun evidence in a disposable workspace
  (`orch-validate-orca-automation-semantics-uzb`).
- Validate CLI discovery conformance so root help and machine-readable context stay aligned and
  passthrough commands such as `claude-teams` cannot be mistaken for inert help surfaces
  (`orch-validate-orca-cli-conformance-bx8`).
- Determine which stable, deterministic knowledge-capture or retrieval checks merit a reusable skill
  or script without turning the workflow into scheduled execution.
- Compare direct Orca agent handoffs with supervised orchestration for bounded research and implementation.
- Define when an independent verifier should be mandatory and what evidence packet it receives.
- Explore a read-only morning discovery brief across Taskman, `br`, Orca, and repository state.

## Later integration questions

- Re-evaluate the documented Auggie ACP agent-backend direction and design Orca's role before implementing agent-session integration.
- Decide whether Taskman should link Orca workspaces, agent sessions, or only stable result references.
- Define event and synchronization semantics before any bidirectional Taskman/`br` integration.
- Establish observability for duration, cost, retries, acceptance, and human intervention before unattended loops.
- Define security and permission tiers for connectors, browser actions, external writes, and destructive operations.

## Selection rule

Choose research that unblocks a concrete decision or reduces a known workflow risk. Do not research
tools merely because they are novel; state the decision the evidence is expected to improve.
