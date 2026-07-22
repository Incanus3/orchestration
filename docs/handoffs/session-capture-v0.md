# Session knowledge-capture v0 decision

**Status:** Parked  
**Updated:** 2026-07-22  
**Resume:** `$resume session-capture-v0`

## Objective

Decide whether to retain the session knowledge-capture loop manually, revise and rerun it, automate
a stable subset, or reject it, then record the accepted outcome.

## Durable references

- [Experiment log](../loops/experiments/session-knowledge-capture-v0.md) contains all five runs and
  their evidence.
- [Session knowledge-capture contract](../loops/contracts/session-knowledge-capture.md) defines the
  experimental loop.
- [Decision 0003](../decisions/0003-provisional-session-protocol.md) owns the provisional practice.
- `orch-session-capture-v0-i8e` tracks the remaining decision and currently blocks
  `orch-evaluate-br-conventions-fzs`.

## Current checkpoint

- The trial completed five materially different runs and is marked as awaiting a human decision.
- The final run implemented and validated the workstream handoff skill group.
- No retain, revise, automate, or reject decision has been made.

## Next actions

1. Review the five-run evidence and choose the trial outcome.
2. Record the outcome in a decision and update the experiment and loop contract accordingly.
3. Close or revise `orch-session-capture-v0-i8e`, then remove this handoff and its index entry.

## Constraints and cautions

- Promotion from experimental to canonical practice is a human decision.
- Automation is not the default; any automated subset needs explicit time, cost, retry, and failure
  behavior.
