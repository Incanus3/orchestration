# 0008: Adopt minimal `br` workflow conventions

**Status:** Accepted  
**Date:** 2026-07-31

**Scope:** These conventions apply where Beads is the selected tracker. Registered repositories
follow [decision 0009](0009-registered-repository-task-tracking.md), which supersedes these Beads
execution conventions there. Migrated Beads stores are read-only historical archives; the instructions
below do not authorize archive writes. Durable knowledge-capture requirements remain applicable
with either tracker.

## Context

The [session knowledge-capture v0 trial](../experiments/session-knowledge-capture-v0.md) used `br`
across five materially different sessions and several post-run repairs. The repository then
evaluated 14 open and closed issues, installed `br` 0.2.16 behavior, current configuration, and a
historical Notes discussion about ready-work discovery. The resulting
[research proposal](../research/br-workflow-conventions.md) found that existing practice was
recoverable and verifiable without custom templates, policy gates, status groups, or a larger issue
type taxonomy.

The evaluation also exposed a boundary that is broader than task tracking. Planning and execution
can produce meaningful learnings, decisions, conclusions, guidance, evidence, and other relevant
information worth retaining. Keeping that information only in an issue, comment, close reason, or
handoff makes the repository's durable knowledge incomplete even when task state is accurate.

## Decision

Adopt the minimal conventions recorded in the [`br` system profile](../systems/br.md):

- use `task` and `bug` unless repeated evidence justifies another lifecycle;
- use optional, restrained labels only as discovery facets;
- use dependencies for executable prerequisites and explicit human-gate text for decisions or
  authorization;
- use `open`, `in_progress`, `blocked`, and `closed`, with `deferred` reserved for genuine
  date-controlled eligibility;
- require concrete outcomes, acceptance criteria, canonical references, and specific completion
  evidence;
- do not add templates, automated policy gates, custom statuses, or repository-specific workflow
  configuration without a demonstrated repeated failure.

Ready-work discovery does not authorize execution. The operator retains control of priority and
selection unless a request has already selected exact work.

Clarify the foundational persistence rule: meaningful learnings, decisions, conclusions, guidance
changes, evidence syntheses, and other relevant results worth keeping beyond the current work must
be persisted in the correct canonical owner under `docs/`, outside `docs/handoffs/`. Information is
worth keeping when it can materially affect future decisions, behavior, authority, verification,
recovery, or resumption. `br` issues own executable task state and compact execution evidence.
Handoffs own only the short-lived resume delta. Both link to canonical documents rather than
replacing them.

## Consequences

The repository gains a small, explicit task lifecycle without introducing configuration or
migration work. Existing issues already conform closely enough that no bulk edits are required.
Future issue types, labels, gates, statuses, or evidence enforcement require observed retrieval,
coordination, or verification failures rather than tool availability alone.

Task completion is not durable knowledge capture. Before closing material work, agents must promote
all meaningful, relevant information worth keeping from planning and execution into its canonical
`docs/` owner, keep task evidence compact, and keep handoffs short-lived.

## Rejected alternatives

- A separate issue type for research, documentation, experiments, features, or epics: current work
  shares one bounded execution lifecycle.
- A closed label taxonomy: the small issue population has not demonstrated a retrieval problem that
  requires one.
- Automated gate or template enforcement: explicit gates, dependencies, acceptance criteria, and
  close evidence have worked without repeated bypass failures.
- Additional review or rework states: no distinct lifecycle need has been observed.
- Storing meaningful information worth retaining in `br` or handoffs alone: this would make
  executable or temporary state compete with canonical documentation.
- Automatically starting the highest-ranked ready issue: readiness is eligibility, not operator
  priority or authorization.
