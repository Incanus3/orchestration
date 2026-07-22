# 0003: Provisional session protocol

**Status:** Superseded by [decision 0007](0007-retain-knowledge-capture-workflow.md)  
**Date:** 2026-07-22  
**Review condition:** Completion of three to five qualifying material-session runs after the orientation baseline

## Context

The repository needs usable session-start, delegation, verification, and closeout rules immediately.
Those rules should not be described as validated merely because they are sensible or passed one
orientation check. Waiting for validation would leave current sessions without a persistence contract;
declaring them permanent would erase the distinction between practice and evidence.

## Decision

Adopt `docs/workflows/session-lifecycle.md`, the persistence policy, and the root routing rules as the
provisional current workflow. Formalize them in the session knowledge-capture loop and run the v0
experiment for three to five materially different sessions after the run-0 orientation baseline.

The rules are binding during the trial because the repository operator explicitly accepted them.
They are not yet a validated loop and must not be scheduled or generalized into tooling on the
strength of run 0.

## Review outcome

[Decision 0007](0007-retain-knowledge-capture-workflow.md) retained the practice after five runs and
reclassified the tested contract as an internally triggered workflow. It is manually executed as
part of work that produces a meaningful durable delta, not scheduled as an unattended loop.

## Consequences

Repository guidance can be operational now while still remaining falsifiable. Agents must distinguish
“current because explicitly adopted” from “validated by evidence.” Experiment findings may repair the
workflow during the trial, but material changes require updating this decision's successor or review
outcome.
