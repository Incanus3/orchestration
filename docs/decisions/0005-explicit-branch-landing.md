# 0005: Require explicit authorization to land branches

**Status:** Accepted  
**Date:** 2026-07-22

## Context

Several completed workstreams were committed, pushed, and then landed directly onto `origin/main`
without a separate human checkpoint. Their branches were focused, verified, conflict-free, and
technically ready to land, but those facts established readiness rather than authorization to update
the target branch.

The final workstream in the sequence stopped after the explicit request to commit and push its
changes. Reviewing that difference exposed an authority boundary: landing changes shared remote
state, can bypass pull-request review and CI, and is not implied by completing, committing, or pushing
a workstream branch.

## Decision

Absent an explicit repository auto-land policy, agents finish ready work on a reviewable branch:

1. commit and push the branch;
2. report its verification state and whether it is ready to land;
3. leave the branch open until the repository operator explicitly requests landing or another
   accepted project policy supplies that authorization.

An instruction to commit and push is a stopping point, not implicit permission to update the target
branch. Generic completion language such as “finish” or “close out” also does not broaden authority
to land. Apply the rule independently in every repository when a workstream spans several
repositories.

## Consequences

Technical readiness and landing authorization are reported separately. This adds a small human
checkpoint and may leave completed branches open temporarily, but keeps consequential shared-state
changes under human control. A repository may adopt a different default through an explicit
auto-land policy.

## Rejected alternatives

- Automatically land every verified branch: confuses evidence of readiness with authority to update
  shared history.
- Keep completed work only locally until landing is approved: weakens recoverability and prevents
  review from another checkout.
- Infer landing permission from broad completion language: makes the external effect depend on an
  ambiguous phrase rather than an explicit request or policy.
