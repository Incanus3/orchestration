# 0005: Refresh remote state and require explicit publication and landing

**Status:** Accepted  
**Date:** 2026-07-22  
**Amended:** 2026-07-31 to require explicit authorization before publication

## Context

Several completed workstreams were committed, pushed, and then landed directly onto `origin/main`
without a separate human checkpoint. Their branches were focused, verified, conflict-free, and
technically ready to land, but those facts established readiness rather than authorization to update
the target branch.

The final workstream in the sequence stopped after the explicit request to commit and push its
changes. Reviewing that difference exposed an authority boundary: landing changes shared remote
state, can bypass pull-request review and CI, and is not implied by completing, committing, or pushing
a workstream branch.

A later cross-repository closeout exposed a related precondition. A stale local branch still carried
the name of a branch that had already been merged and deleted remotely. Pushing new work without
first refreshing the target and remote review state recreated that obsolete branch and combined
several later workstreams under its old identity.

## Decision

Committing locally, verifying work, or determining that a branch is publishable does not authorize
publication. Push a branch or open a review only after explicit operator authorization or under an
accepted repository publication policy.

Before an authorized publication:

1. fetch or pull the current target and refresh remote branch and review state;
2. choose a new purpose-named branch or confirm that an existing open branch is appropriate;
3. never reuse a branch merely because its stale local ref remains after the remote branch was
   merged, closed, renamed, or deleted;
4. publish only the authorized branch or review;
5. report its verification state and whether it is ready to land;
6. leave the branch open until the repository operator explicitly requests landing or another
   accepted project policy supplies that authorization.

An instruction to commit and push authorizes that publication but is a stopping point, not implicit
permission to update the target branch. An instruction to commit without publishing, and generic
completion language such as “finish” or “close out,” do not authorize a push, review, or landing.
Apply the rule independently in every repository when a workstream spans several repositories.

## Consequences

Technical readiness, publication authorization, and landing authorization are reported separately.
This adds small human checkpoints and may leave completed work local or published branches open
temporarily, but keeps shared-state changes under human control. Refreshing remote state also
prevents obsolete branch names and closed reviews from being accidentally revived. A repository may
adopt different defaults through explicit publication and landing policies.

## Rejected alternatives

- Automatically land every verified branch: confuses evidence of readiness with authority to update
  shared history.
- Automatically publish every verified branch: confuses recoverability or review readiness with
  authority to alter shared state.
- Infer landing permission from broad completion language: makes the external effect depend on an
  ambiguous phrase rather than an explicit request or policy.
- Push the currently applied branch without refreshing remote state: lets stale local topology
  override the current shared repository state.
