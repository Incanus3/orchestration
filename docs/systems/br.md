# br

**Status:** Accepted practice only where Beads is selected; historical reference elsewhere  
**Decision:** [0008: Adopt minimal `br` workflow conventions](../decisions/0008-minimal-br-workflow-conventions.md)  
**Evidence:** [Minimal `br` workflow conventions](../research/br-workflow-conventions.md)

**Scope:** Resolve `taskman repo show --json` first. A valid binding selects Taskman under
[decision 0009](../decisions/0009-registered-repository-task-tracking.md). Only an explicitly unbound
repository that retains Beads uses the task-tracking procedures below. Failed lookup, invalid binding,
authentication failure, or unavailable backend stops affected tracker operations without fallback.
After migration, Beads is a read-only historical archive: normal delivery must not create, claim,
close, export, sync, repair, or otherwise mutate it. Archive maintenance needs separate authorization.

## Role and authority

`br` is a repository-local, agent-oriented task tracker. Its primary state is SQLite under
`.beads/`, with JSONL export for version-controlled task-state transfer. It never performs
version-control operations.

Where selected, `br` records bounded tasks, dependency relationships, claim/status state,
coordination diagnostics, progress, and compact verification evidence. Every meaningful
learning, decision, conclusion, guidance change, and other relevant result worth keeping beyond the
current work belongs in its canonical owner under `docs/`, outside `docs/handoffs/`, as defined by the
[persistence policy](../foundations/persistence-policy.md).

## Use `br` when selected for

- tasks expected to fit within one session or a short sequence of sessions;
- work decomposition and dependency ordering;
- ready-work discovery and explainable scheduling;
- agent claims, status, comments, audit history, recorded human gates, and blockers;
- follow-ups found during research, implementation, or verification.

Do not turn every observation into an issue. First decide whether it is actionable.

## Agent entry points when selected

```text
br capabilities --format json
br ready --json
br coordination status --json
br show <id> --json
```

Claim before performing tracked work, keep issue scope bounded, and close with specific evidence.
Use machine-readable output in automation. Keep `.beads` state and the repository changes that satisfy
it together in version control.

## Repository conventions when selected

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

Issue comments and close reasons contain compact progress and verification evidence that helps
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

### Diagnostic caveats in `br` 0.2.19

These observations apply to `br` 0.2.19 at
[commit `d91e89d`](https://github.com/Dicklesworthstone/beads_rust/commit/d91e89df6a35265f9f5aad00016c4d5a96921327)
and should be re-tested after an upgrade. They are diagnostic reference, not authority to repair
a migrated archive during normal delivery.

- The earlier `base_jsonl.missing_post_flush` warning no longer reproduces in an in-sync workspace:
  a dirty `br sync --flush-only` now creates the merge anchor. A related real failure remains.
  Mutating commands can auto-flush `issues.jsonl`; a following explicit flush then takes its no-op
  path and does not refresh an existing stale `beads.base.jsonl`. `br doctor` correctly warns that
  such an anchor is unsafe for a future three-way merge. Confirm `br sync --status --json` reports
  healthy, synchronized state, preview the scoped repair with
  `br doctor --repair --dry-run --only fm-state_files-base-jsonl-missing-or-stale --json`, then run
  the same command without `--dry-run` and verify the `base_jsonl` check is `ok`.
- Treat the age-only `.write.lock` warning as a diagnostic false positive unless actual lock
  acquisition fails. `br` opens a persistent file without truncating or touching it and uses an
  advisory kernel lock whose release is tied to the open file description, not to deletion of the
  path. Normal successful commands therefore leave the file's old mtime unchanged. Do not move the
  file merely because it is old: replacing the path while any process still holds the old inode can
  split writers across two independent locks. A successful mutating command or a successful
  point-in-time `flock -n .beads/.write.lock true` probe shows that the old file is not wedging the
  workspace. Investigate processes only after a real lock timeout or acquisition error.

## Boundary with Taskman

- In an explicitly unbound Beads repository, Taskman can track the broader commitment while `br`
  tracks bounded tasks, status, dependencies, progress, and verification evidence.
- In a registered clone, Taskman tracks both commitments and repository tasks. Archived Beads
  issues provide historical source references rather than current task state or an additional writable queue.

Where Beads is selected, the mapping may be one Taskman commitment to many `br` issues. Keep that
mapping explicit. Neither cross-system links nor migration imports authorize automatic completion
propagation; that requires a separately accepted and tested contract.

The [dated capability map](../research/taskman-br-capability-map.md) compares the `br`
0.7.0 reference inventory, with installed 0.7.3 help spot checks, against Taskman's current checkout
and identifies gaps relevant to that boundary. The
`br` 0.2.19 diagnostic observations above are historical version-specific evidence, not current
0.7.0 behavior claims. The map also retains dated schema-migration and reconciliation evidence;
those observations do not establish current tracker authority or archive-maintenance permission.

## Open integration questions

- How Orca orchestration task state should reference rather than duplicate selected-tracker state. The
  current [cross-system linkage proposal](../research/cross-system-linkage-metadata.md) assigns
  attempt references to `br` but remains non-operational pending supported structured fields.
