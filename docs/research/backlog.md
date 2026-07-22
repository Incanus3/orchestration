# Research backlog

Executable research should be represented by `br` issues. This file groups the durable questions so
they remain discoverable even when individual issues are completed or replaced.

## Near term

- Map the full `orca` CLI command surface and capability groups, especially the shared terminal/agent model, agent-session lifecycle and interaction, and structured human-to-agent or agent-to-agent orchestration.
- Define the minimum Taskman CLI contract needed for agent-safe management of projects, lists, and tasks before treating Taskman as an operational system of record.
- Define the minimal metadata connecting a Taskman task, one or more `br` issues, and an Orca workspace without duplicating their state.
- Evaluate useful `br` issue types, labels, gates, and evidence templates for this repository.
- Run the session knowledge-capture experiment and identify measurable orientation friction.
- Inventory the highest-value material under `~/Notes/Pocitace/AI` without importing the raw library.

## After manual workflow evidence

- Determine which session-start and closeout steps merit a reusable skill or script.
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
