# Session handoffs

**Status:** Current workflow by [decision 0004](../decisions/0004-workstream-handoffs.md)

## Purpose and boundary

A handoff carries the smallest operational delta a fresh session needs to continue unfinished work.
It is short-lived bookkeeping, not a durable source of truth. Persist specifications, rationale,
decisions, reusable learnings, experiment evidence, task state, and dependencies in their canonical
locations, then reference them from the handoff.

## Identity and resolution

Each workstream has a descriptive lowercase kebab-case slug such as `taskman-cli`. Its storage path is
`docs/handoffs/<slug>.md`, but callers use only the slug:

```text
$handoff taskman-cli
$status taskman-cli
$resume taskman-cli
```

Rules:

- `$handoff <slug>` creates or updates that workstream.
- Bare `$handoff` updates the handoff used to start the session; otherwise it derives a meaningful,
  non-colliding slug and reports it.
- `$status <slug>` and `$resume <slug>` resolve the matching indexed handoff without requiring a path
  or extension.
- Bare `$status` and `$resume` select the sole active handoff, present the indexed choices when
  several exist, and report that no handoff exists when the index is empty.
- An explicit slug never silently falls back to a similarly named file.

## Content contract

Keep each handoff current and concise. Include:

- objective and intended outcome;
- status: active, blocked, or parked;
- updated date and public resume slug;
- durable references, including the relevant `br` issue when one exists;
- current phase or checkpoint and what is already complete;
- immediate next actions in order;
- blockers, pending human decisions, and constraints;
- failed or abandoned attempts whose details are needed to avoid repetition;
- temporary assumptions that the resumed session must verify;
- relevant skills or environment cautions when they materially affect continuation.

Do not copy canonical documents, acceptance criteria, full logs, secrets, chat transcripts, or a list
of currently dirty files. If a failed attempt reveals a durable constraint, promote that constraint to
the appropriate issue or document and link it.

## `$handoff` procedure

1. Harvest durable facts, decisions, evidence, and follow-ups into their authoritative locations.
2. Resolve the explicit slug or current workstream; never overwrite an unrelated handoff.
3. Create or update `docs/handoffs/<slug>.md` with only the resume delta.
4. Add or update its one-line entry in `docs/handoffs/INDEX.md`.
5. Check that durable references resolve and that no sensitive material was captured.
6. Return the copy-ready prompt `$resume <slug>`.

Creating a handoff does not automatically commit, push, or alter unrelated task state. If the next
session will run in another checkout, arrange an explicit version-control handoff separately.

## `$status` procedure

1. Resolve the slug through `docs/handoffs/INDEX.md` using exactly the `$resume` zero/one/many rules.
2. Read the selected handoff without changing it or continuing the workstream.
3. Report the workstream objective, recorded status, current phase or checkpoint, immediate next one
   to three actions, blocker and reason when blocked, and any pending decision or prerequisite.
4. Include the handoff's updated date and distinguish absent information as unknown rather than
   inferring it.
5. Keep the result concise and optionally name the primary durable references needed for context.

`$status` reports the handoff as recorded. It does not refresh `br`, workspace, version-control, or
external-system state unless the user separately requests verification. Use `$resume` to refresh live
state and continue work.

## `$resume` procedure

1. Resolve the slug through `docs/handoffs/INDEX.md`; for bare resume, apply the ambiguity rules above.
2. Read the handoff and only the durable references needed for its immediate next action.
3. Refresh live `br`, workspace, version-control, and external-system state; the handoff is not proof
   that those systems remain unchanged.
4. Reconcile stale statements by updating the handoff or its durable authority as appropriate.
5. State the recovered objective, checkpoint, and next action, then continue unless a recorded human
   gate or newly discovered blocker requires input.
6. Reuse the same slug on the next handoff.

## Completion and cleanup

When the workstream completes, first persist any remaining durable information and close or update its
authoritative tasks. Then delete the handoff and its index entry in the same change. Keep a completed
handoff only when a specific recovery need exists; use a canonical document for historical rationale.
