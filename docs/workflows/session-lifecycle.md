# Session lifecycle

**Status:** Accepted current workflow  
**Decision:** [0007: Retain knowledge capture as an internally triggered workflow](../decisions/0007-retain-knowledge-capture-workflow.md)

## Purpose

Make each session easy to start, appropriately supervised while running, and durable after its chat
context disappears.

## 1. Orient

1. Read root `AGENTS.md` and `INDEX.md`.
2. When resuming, resolve the named workstream through the
   [handoff workflow](session-handoffs.md) and follow its durable references.
3. Follow only the documentation indexes relevant to the request.
4. Inspect `br ready --json` and open the relevant issue when the work is already tracked.
5. Inspect the current workspace and version-control state before editing; distinguish pre-existing
   or user-owned changes from changes attributable to this task.
6. State the intended outcome, material assumptions, human gates, and required evidence.

## 2. Bound the work

Create or refine a `br` issue when work spans meaningful steps, dependencies, or sessions. A good
bounded task or delegated unit identifies the output, acceptance criteria, relevant context,
permitted writes, forbidden actions, verification, and escalation rule.

Choose the least autonomous mode that avoids unnecessary interruption. Do not delegate work that is
serial, tightly coupled, or cheaper to complete directly.

## 3. Execute and coordinate

- Delegate independent questions or isolated implementations when parallelism pays for its coordination.
- Give each writable artifact exactly one owner.
- Keep the operator informed at meaningful checkpoints, decisions, blockers, and scope changes.
- Persist important intermediate state when losing it would make recovery expensive.
- Treat unexpected results as evidence; do not smooth them into a success narrative.

## 4. Verify

Map evidence to the acceptance criteria. Run deterministic checks where possible. For consequential
work, use a fresh or independent verifier that inspects the artifact rather than the maker's rationale.
The verifier must be allowed to reject completion.

## 5. Close out

Run the [knowledge-capture workflow](knowledge-capture.md) for every relevant delta worth retaining
beyond the current work and follow [the persistence policy](../foundations/persistence-policy.md):

1. update canonical knowledge and decisions;
2. update affected indexes;
3. update or create `br` follow-ups and dependency state;
4. update the active handoff when work remains, or remove it when the workstream completes;
5. record evidence and uncertainty;
6. check modified authored artifacts for person-specific language and express authority through the
   roles defined by [decision 0006](../decisions/0006-person-agnostic-guidance.md);
7. when publication is authorized, refresh the target plus remote branch and review state, then
   choose a new purpose-named branch or confirm that an existing open branch is appropriate;
8. commit ready work when appropriate, but push or open a review only with explicit operator
   authorization or an accepted publication policy; report whether the branch is ready to publish
   or land, and leave the target branch unchanged unless landing is separately authorized;
9. summarize the achieved outcome and remaining next actions.

Do not mark a Taskman commitment Done or promote an experimental process without the human checkpoint
defined for it. Knowledge capture is internally triggered but manually executed as part of the work;
it is not a scheduled loop. Treat technical readiness and authority to update shared target branches
as separate questions, as required by [decision 0005](../decisions/0005-explicit-branch-landing.md).

## Recovery after interruption

A resumed agent should be able to recover from the named handoff, its durable references, the current
`br` issue, and freshly inspected workspace and version-control state. If those are insufficient,
repair the missing persistence mechanism as part of closeout rather than relying on the prior conversation.
