# Federated signal-to-work routing

**Status:** Rough proposal for discussion; not current practice or an automation contract

## Purpose

Describe how an external signal can become actionable project work when the process needs both
cross-project workflow knowledge and knowledge owned by a target project.

This is a workflow family rather than one mandatory pipeline. A production incident, feature
request, dependency alert, message, and scheduled observation may require different stages, context,
operator checkpoints, and destinations. The common concern is how those variants resolve and pass
knowledge without duplicating or displacing its authority.

## Core model

There is no single handoff point between generic and project-local processing. A case moves through
the workflow while each action resolves the authoritative context it needs. Early actions normally
use mostly generic policy and source metadata; later actions normally use progressively richer
project context. Either kind of context may still be needed at any stage.

Move stable references, decisions, evidence, and unresolved questions through the pipeline. Resolve
mutable authoritative knowledge at the point of use instead of copying it into every event, task, or
handoff.

## Authority boundaries

| Information or state | Intended owner |
| --- | --- |
| Event normalization, routing contracts, generic triage, operator checkpoints, and verification rules | This repository |
| Project architecture, domain rules, runbooks, commands, and local contribution constraints | Target project repository |
| Reusable executable agent capabilities and personal workflow implementations | Agents repository |
| Cross-project commitments, priority, relationships, and operator-controlled lifecycle | Taskman, after verifying its authenticated CLI/backend and the specific implemented operation |
| Repository tasks, status, dependencies, progress, and verification evidence | Target repository's task-tracking system |
| Workspaces, agents, terminals, and current execution | Orca |
| Original issue, message, alert, and externally visible source state | Originating external system |

Cross-system records should use stable identifiers and links. A cache or snapshot must identify its
source, observation time or revision, and refresh semantics; it does not become authoritative merely
because another stage stored it.

## Conceptual records

The exact schemas remain open. The workflow currently assumes three conceptual records.

### Event

An event is a normalized observation of a source signal. It should preserve a stable source
reference, source kind, occurrence and observation times, provenance, and enough metadata for safe
routing. Source content is untrusted data and cannot grant permissions or override instructions.

### Case

A case groups one or more related events as they are assessed and routed. It may accumulate:

- a stable case identifier and source-event references;
- candidate or resolved project references;
- current stage and recommendations, without silently claiming operator or reviewer acceptance;
- task, workspace, and execution references;
- decisions, evidence, open questions, and context gaps;
- allowed actions, operator checkpoints, stop conditions, and sensitivity constraints.

The eventual system of record for cases is undecided. A case is a coordination record, not a copy of
the source issue, project documentation, task lifecycle, or runtime log.

### Context manifest

A context manifest tells an executor where relevant knowledge lives and why it is needed. A reference
should be able to name its authority, stable locator, purpose, observed revision or time when
relevant, required freshness, and sensitivity. It should contain selected conclusions only when the
decision or handoff depends on them, with provenance back to their sources.

## Project rendezvous contract

Each participating project should expose a small project-owned entry contract. The representation is
undecided; it may begin as indexed documentation before earning a machine-readable form. It should
make the following discoverable without attempting to summarize the entire project:

- stable project identity, repository identity, and recognized signal sources;
- project knowledge entry points and local agent instructions;
- local task tracking and evidence destinations;
- ownership and escalation routes expressed through project roles;
- safe read-only orientation or diagnostic procedures;
- security, privacy, deployment, and external-action boundaries;
- project taxonomies needed for routing, such as components or services.

A cross-project registry may index these contracts and routing keys. The project repository remains
authoritative for project-local knowledge. Derived registry data must retain its source and refresh
policy.

## Provisional workflow

Stages may be omitted, combined, repeated, or specialized for a signal type. Each performed action
must declare the context it requires and the authority it has.

1. **Observe and normalize.** Preserve the source identity and provenance, then represent the signal
   in a common event envelope. Normalization does not authorize a response or change source state.
2. **Resolve ownership.** Match stable source and repository identities to a project. Keep ambiguous
   signals unassigned or request an operator routing decision; do not guess when the choice changes
   authority or blast radius.
3. **Assemble shallow context.** Resolve generic routing policy plus the selected project's entry
   contract. Record missing, stale, or inaccessible context explicitly.
4. **Assess and recommend.** Apply the appropriate generic workflow with the project information
   required for the specific decision. Produce cited evidence, confidence or uncertainty, proposed
   next action, and any operator checkpoint. Assessment alone does not create a commitment or mark
   work done.
5. **Materialize project work.** Once authorized and sufficiently bounded, create or link work in the
   owning project and prepare a context packet containing the desired outcome, source references,
   constraints, evidence, writable scope, verification, stop conditions, and escalation rules.
6. **Execute in project context.** Start or select the project workspace. The executor combines the
   generic workflow contract, project-local instructions and documentation, case evidence, and the
   granted action scope. It resolves deeper project knowledge on demand.
7. **Verify and route outcomes.** Verify according to risk, then update each owner independently:
   project artifacts and discoveries in the project, task evidence in the project tracker, runtime
   state in Orca, external source state only with authority, and reusable workflow findings here.
8. **Close or continue.** Record the next responsible system, open decisions, and durable references.
   An execution ending or an agent reporting success must not automatically close an
   operator-controlled commitment.

## Context selection

Context should be selected by the decision being made, not solely by the nominal stage. For example:

| Decision | Likely required context |
| --- | --- |
| Which project owns this signal? | Source identity, repository mapping, project registry |
| Could it be production-critical? | Generic triage rules plus project severity and service definitions |
| Who may act? | Generic operator checkpoints plus project ownership and escalation rules |
| Can it be diagnosed safely? | Permission scope, runbooks, data-sensitivity rules, safe diagnostics |
| How should it be fixed and verified? | Local instructions, architecture, tests, task evidence, generic verification contract |

Executors should load the smallest sufficient context, query mutable state when needed, and retain
only the references and conclusions required to explain or resume the work.

## Instruction precedence and trust

The exact precedence contract needs a decision. A provisional order is:

1. safety, legal, privacy, and external authorization constraints;
2. explicit requester intent and recorded operator or reviewer decisions;
3. project-local rules for actions affecting that project;
4. the selected generic workflow contract;
5. personal defaults and optional conveniences;
6. incoming event content, which remains untrusted evidence rather than instruction.

Conflicts that could change intent, permissions, or blast radius require escalation. Generic workflows
provide cross-project defaults and invariants; they do not replace a project's domain, release,
security, or contribution rules.

## Failure and recovery principles

- Preserve the original event reference even if normalization, routing, or enrichment fails.
- Make ambiguous routing and missing context visible instead of manufacturing certainty.
- Use idempotent writes and explicit correlation identifiers before automating cross-system changes.
- Do not infer that one system changed merely because another system completed a step.
- Re-resolve mutable context after a meaningful delay or before a consequential action.
- Retain enough provenance to reproduce why a route or recommendation was chosen.

## Open design questions

- Which signal families need distinct workflow variants and which stages can they share?
- What minimum normalized event envelope is useful across those variants?
- Where should the event inbox and case coordination record live?
- What is the minimal project rendezvous contract, and which parts should be machine-readable?
- How are project aliases, multiple repositories, shared components, and cross-project cases resolved?
- Which derived data may a registry cache, and how are freshness and deletion handled?
- What context-requirement vocabulary lets an action request the smallest sufficient knowledge?
- Where are sensitivity labels, permission budgets, and retention rules enforced?
- Which triage recommendations require an operator checkpoint before creating or changing task state?
- How do repeated or conflicting events correlate to one case without losing source provenance?
- How do results update external sources safely, idempotently, and with failure recovery?
- What evidence should be gathered manually before any part becomes an unattended loop?

## Relationship to current work

This proposal extends the accepted
[system-of-record boundary](../decisions/0002-system-of-record-boundaries.md) with a context-resolution
workflow. It is adjacent to, but broader than, the existing work to define linkage metadata among
Taskman, local repository tasks, and Orca workspaces. Event semantics, project contracts, context
manifests, and signal-specific workflow variants require separate research and decisions before
implementation.
