# br

**Status:** Accepted current practice  
**Decision:** [0008: Adopt minimal `br` workflow conventions](../decisions/0008-minimal-br-workflow-conventions.md)  
**Evidence:** [Minimal `br` workflow conventions](../research/br-workflow-conventions.md)

## Role and authority

`br` is the repository-local, agent-oriented execution tracker. Its primary state is SQLite under
`.beads/`, with JSONL export for version-controlled task-state transfer. It never performs
version-control operations.

Within this repository, `br` is authoritative for bounded executable work, dependency relationships,
claim/status state, coordination diagnostics, and compact completion evidence. Every meaningful
learning, decision, conclusion, guidance change, and other relevant result worth keeping beyond the
current work belongs in its canonical owner under `docs/`, outside `docs/handoffs/`, as defined by the
[persistence policy](../foundations/persistence-policy.md).

## Use `br` for

- tasks expected to fit within one session or a short sequence of sessions;
- work decomposition and dependency ordering;
- ready-work discovery and explainable scheduling;
- agent claims, status, comments, audit history, recorded human gates, and blockers;
- follow-ups found during research, implementation, or verification.

Do not turn every observation into an issue. First decide whether it is actionable.

## Agent entry points

```text
br capabilities --format json
br ready --json
br coordination status --json
br show <id> --json
```

Claim before performing tracked work, keep issue scope bounded, and close with specific evidence.
Use machine-readable output in automation. Keep `.beads` state and the repository changes that satisfy
it together in version control.

## Repository conventions

### Admission and selection

Create or refine an issue when work is actionable and spans meaningful steps, dependencies, or
sessions. Do not create issues for routine narration, non-actionable observations, or trivial steps
with no recovery value.

Use `br ready --json` to discover unblocked candidates. Readiness means eligible for selection, not
authorized to start. The operator chooses among meaningful alternatives unless a request already
selects an exact issue or workstream.

### Types and labels

Use `task` for bounded implementation, documentation, research, experiments, verification, and
similar work. Use `bug` for observed behavior that contradicts an intended or documented contract.
Add another issue type only after repeated work demonstrates a distinct lifecycle that `task` cannot
represent.

Labels are optional discovery facets, not workflow controls. Reuse lower-case labels and use the
smallest set that materially improves retrieval. Do not encode status, priority, ownership, gates,
or completion in labels. Add a label only for an observed retrieval need; no closed repository label
taxonomy is currently required.

### Gates and states

Use dependency edges for executable prerequisites and an explicit `Human gate:` paragraph for
authorization, intent, acceptance, priority, or consequential external action. Use comments or
canonical documents to explain blockers. Do not treat technical readiness, passing verification, or
a closed dependency as satisfying a human gate.

Use these states:

- `open` for unstarted work, whether ready or dependency-blocked;
- `in_progress` for actively owned work, entered through an atomic claim when practical;
- `blocked` for selected or started work that cannot currently proceed;
- `closed` when acceptance criteria are satisfied or an explicit terminal reason is recorded through
  the dedicated close command.

Return blocked work to `in_progress` when execution resumes. Use `deferred` only when a real future
date controls eligibility. Do not add custom statuses, status groups, automated gates, or a
repository policy file until a repeated failure demonstrates the need.

### Content, evidence, and handoffs

Every material issue states a concrete outcome, acceptance criteria, applicable dependencies and
human gates, and links to the canonical specifications, decisions, experiments, or other documents
needed to understand the work.

Issue comments and close reasons contain compact execution and verification evidence that helps
another session resume or verify the task. They must not be the only home for meaningful learnings,
decisions, conclusions, guidance, or other relevant information worth retaining beyond the current
work. Persist that information in the correct canonical `docs/` owner and link it from the issue.

A handoff is different from both: it contains only the short-lived operational delta needed to
resume an unfinished workstream. It links to canonical documents and `br` task state without copying
acceptance criteria, durable rationale, reusable learnings, or full evidence. Follow the
[session-handoff workflow](../workflows/session-handoffs.md) for that boundary.

Close with a specific reason naming the completed output or behavior, verification performed, and
any unresolved limitation or tracked follow-up. The wording is guidance rather than a mandatory
template. Run `br sync --flush-only` and keep the resulting `.beads` change with the repository
changes that satisfy the issue.

## Boundary with Taskman

- Taskman answers: “What meaningful outcome do I intend to accomplish?”
- `br` answers: “What bounded executable work is ready here, and what does it depend on?”

The mapping may be one Taskman task to many `br` issues. It should remain explicit and must not create
automatic completion propagation until separately designed and tested.

## Open integration questions

- How Orca orchestration task state should reference rather than duplicate `br` issue state. The
  current [cross-system linkage proposal](../research/cross-system-linkage-metadata.md) assigns
  attempt references to `br` but remains non-operational pending supported structured fields.
