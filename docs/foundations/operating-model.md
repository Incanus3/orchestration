# Operating model

## Control-plane role

This repository connects four external systems without replacing them:

1. Notes supplies source material and exploratory knowledge.
2. Taskman tracks high-level commitments and this repository's tasks, status, dependencies, progress,
   and verification evidence through its authenticated interface; verify the installed CLI, backend,
   and authorization before writing. Human acceptance controls terminal and consequential decisions.
3. Orca owns project workspaces, terminals, browsers, agents, and runtime orchestration.
4. The Agents repository owns the global skillset manager, named reusable skill collections, and
   their activation or projection into agent environments.

The repository owns the durable explanation of how those layers should work together. The accepted
boundary is recorded in [decision 0002](../decisions/0002-system-of-record-boundaries.md), with
Taskman task tracking established by [decision 0009](../decisions/0009-registered-repository-task-tracking.md).
Those decisions are canonical for authority assignment; `docs/systems/` owns current operational detail.
The layer list here is a routing summary and defers to those sources if wording diverges.

## Knowledge lifecycle

New material moves through explicit states:

1. **Source:** an external note, tool capability, observation, or result.
2. **Research:** a grounded synthesis or unresolved question.
3. **Proposal:** a possible process or design, not yet canonical.
4. **Experiment:** a bounded trial with success and stop criteria.
5. **Decision:** accepted direction with rationale and consequences.
6. **Practice:** an accepted workflow or loop contract, classified by how it is triggered and run.
7. **Tool:** automation justified by stable repeated practice.

Do not present a proposal or one successful trial as validated practice. A maintainer may explicitly
adopt a provisional practice before validation when immediate working rules are needed; label it,
link its experiment, and set the review condition that will retain, revise, or remove it.

## Workflow and loop distinction

- A **workflow** is a bounded procedure triggered explicitly or by an internal event during work,
  such as a feature finishing, a handoff becoming necessary, or meaningful knowledge being acquired.
  Its steps may repeat while navigating or updating a hierarchy without making the procedure a loop.
- A **loop** is recurring execution driven by an external event, signal, or schedule. A loop contract
  requires explicit trigger, authority, state, budgets, retries, stop conditions, and failure behavior
  before automation or unattended use.

Use the trigger and execution model, not the presence of repeated steps, to classify a practice.

## Work lifecycle

- Taskman represents outcomes that matter beyond a short repository work cycle. An agent
  identifies candidate commitments for operator routing and creates them only when authorized and
  connected to the intended backend through a current interface.
- A Taskman Task represents one bounded piece of actionable work, including research and docs.
  Resolve the repository binding first. A missing or invalid binding, lookup failure, or unavailable
  backend stops affected tracking operations; report the problem rather than using another queue.
- Explicit assignment permits bounded Task updates, evidence comments, and In Progress/In Review
  transitions after reading the thread and blockers. Terminal decisions, reopening, blocker overrides,
  and material scope or priority changes require operator decisions. Taskman has no atomic claim;
  coordinate ownership before concurrent work.
- Orca provides the workspace and agent runtime used to perform the task.
- Repository documents preserve conclusions and operating knowledge.
- Evidence is attached to the task, document, or decision that claims completion. Import, runtime
  activity, and passed checks do not grant execution or completion authority.

## Allowed agent work

Within a scoped request, agents may read relevant local sources, synthesize findings, update this
repository, record authorized work and evidence in Taskman, test manual procedures,
implement repository-owned tools, and run proportional verification. Decision 0009 defines bounded
Taskman assignment authority and the decisions reserved for the operator.

Agents should request human direction before changing priorities or intended outcomes, expanding
authority to another system or person, taking difficult-to-reverse actions, publishing externally,
or promoting an experiment into canonical practice when the evidence remains ambiguous.

## Improvement cycle

For each material failure or avoidable interruption:

1. identify whether the cause was missing context, ambiguous intent, task size, ownership, weak
   verification, missing state, unsafe permissions, or a poor stop condition;
2. choose the smallest durable intervention;
3. test it in a bounded experiment;
4. retain it only if the evidence shows a net improvement;
5. record the decision and update the relevant indexes or workflows.

Prefer a clear sentence or checklist before a new script, and a script before a complex service.
