# 0007: Retain knowledge capture as an internally triggered workflow

**Status:** Accepted  
**Date:** 2026-07-22

## Context

[Decision 0003](0003-provisional-session-protocol.md) adopted the repository's session and
persistence rules provisionally and required a bounded trial before they could be retained,
revised, partly automated, or rejected. The
[v0 experiment](../experiments/session-knowledge-capture-v0.md) exercised indexed orientation
and durable closeout across five materially different runs. It found consistent value, no writer
collisions, and few avoidable human interruptions while producing concrete routing, authority,
handoff, verification, and closeout repairs.

The trial also showed that the tested contract was classified incorrectly. Its capture behavior is
not an unattended recurring loop driven by a schedule or outside signal. It is a workflow activated
by internal events during ordinary work: meaningful information is learned, a decision is made, a
practice or tool changes, research advances, or resumable state must be preserved. Indexed retrieval
is the complementary future workflow, already covered by session orientation and progressive
disclosure, rather than a second contract that needs scheduled execution.

## Decision

Retain knowledge capture as accepted current practice and reclassify it from a loop contract to the
[knowledge-capture workflow](../workflows/knowledge-capture.md).

The workflow is implicitly triggered whenever repository work produces a meaningful durable delta.
Agents execute it as part of the current work without requiring a separate requester instruction.
They capture the result immediately when delay risks loss and otherwise during session closeout.
Minor evidence-backed adjustments may be made as the workflow is used; a new bounded experiment is
required only when a material change or unresolved risk makes revalidation useful.

Do not schedule or run the workflow unattended. Any future loop must have a genuine external trigger
or recurrence need and must define authority, time and cost budgets, retry behavior, stop conditions,
and failure notification. Small deterministic tools may support capture or verification after their
behavior proves stable, but tooling does not change the workflow's internal-event trigger or remove
human judgment over canonical practice.

Preserve the completed v0 experiment as evidence of the classification change. Treat later
retrieval through root guidance, hierarchical indexes, canonical documents,
current task state, and workstream handoffs as the complementary discovery path defined by the
[session lifecycle](../workflows/session-lifecycle.md).

## Consequences

The repository now has an accepted, mandatory capture workflow rather than a provisional manual
loop. Meaningful learning should no longer wait for an explicit documentation request. The workflow
can continue to improve incrementally without rerunning v0 for minor adjustments, while material
changes remain subject to evidence and maintainer judgment.

The loops directory no longer claims ownership of session knowledge capture. The completed
experiment remains discoverable and explicitly records its retained outcome. Indexed retrieval
continues to be tested in ordinary use: discovery failures are evidence that should trigger a
targeted navigation or capture repair.

## Rejected alternatives

- Reject the practice: contradicted the value and recovery evidence from the completed trial.
- Rerun the same experiment: would add little evidence because the retained workflow may be adjusted
  incrementally during use.
- Schedule the whole process: does not match its internal-event triggers and would automate
  judgment-heavy capture without stable unattended behavior.
- Keep calling it a loop: obscures the distinction between internally triggered human-agent work and
  externally triggered or recurring automation.
