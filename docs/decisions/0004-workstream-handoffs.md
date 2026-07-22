# 0004: Workstream-scoped handoffs

**Status:** Accepted  
**Date:** 2026-07-22

## Context

Durable specifications, decisions, issue state, and learnings are insufficient when work stops in the
middle of a phase or experiment. A fresh session also needs a small operational delta: the current
checkpoint, immediate next action, blockers, failed attempts, and the durable sources to reload.

A single repository-wide handoff file would be easy to discover but would allow only one active
workstream, encourage overwrites, and collide under parallel work. Storing all progress in `br` would
tie recovery to one issue even when a session spans several artifacts or systems.

## Decision

Use `docs/handoffs/` as a short-lived registry with one handoff per active, blocked, or deliberately
parked workstream. `docs/handoffs/INDEX.md` lists the live handoffs. Each workstream has a stable,
descriptive slug, stored internally as `docs/handoffs/<slug>.md`.

The slug is the public identity. The preferred commands are `$handoff <slug>` and `$resume <slug>`;
callers do not provide the directory or `.md` extension. Bare `$handoff` updates the handoff from which
the session resumed or derives an unambiguous workstream slug. Bare `$resume` opens the sole active
handoff and asks for a choice when several are active.

Handoffs contain only the resume delta and links to durable authorities. They do not replace `br`,
Taskman when available, specifications, decisions, workflows, experiment evidence, or version-control
inspection. Update a workstream's file in place across sessions. After completion, harvest remaining
durable information, update authoritative state, and delete the handoff and index entry; do not create
an archive by default.

## Consequences

Multiple workstreams can pause independently without making resume ambiguous. The index and cleanup
rule add small maintenance costs and must be enforced to prevent stale handoffs or a shadow task
tracker. Resume must refresh live task and workspace state rather than trusting stored snapshots.

The existing personal `handoff` skill must be tightened to this contract, and a complementary
`resume` skill must be implemented and tested before command behavior can be considered reliable.

## Rejected alternatives

- One root `HANDOFF.md`: simpler, but cannot represent concurrent or parked work safely.
- Full paths as the command interface: exposes storage details and is unnecessarily verbose.
- Permanent handoff archives: duplicate durable history and make stale operational state discoverable.
- `br` comments alone: useful issue evidence, but not a cross-artifact session checkpoint.
