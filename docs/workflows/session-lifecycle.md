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
4. Resolve this repository's Taskman Project with `taskman repo show --json`. Missing or invalid
   binding, failed lookup, authentication failure, or backend outage stops affected tracking
   operations; report the configuration or access problem rather than using another queue.
   Inspect Tasks with descendants and blockers, and read the relevant Task and thread when work
   is already tracked. Taskman has no computed ready queue or atomic claim.
5. Inspect the current workspace and version-control state before editing; distinguish pre-existing
   or user-owned changes from changes attributable to this task.
6. State the intended outcome, material assumptions, human gates, and required evidence.

## 2. Bound the work

Create or refine a Taskman Task when work spans meaningful steps, dependencies, or
sessions, within the operator-authorized scope. [Decision 0009](../decisions/0009-registered-repository-task-tracking.md)
defines authority to update Taskman task records. A good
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
3. update or create authorized follow-up Tasks, dependencies, and evidence in Taskman;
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

Assigned agents may explicitly move nonterminal work to In Progress or In Review and append
evidence. Done/Will Not Do, terminal reopening, blocker overrides and material scope/priority
changes retain explicit operator decisions. Do not promote an experimental process without the human checkpoint
defined for it. Knowledge capture is internally triggered but manually executed as part of the work;
it is not a scheduled loop. Treat technical readiness and authority to update shared target branches
as separate questions, as required by [decision 0005](../decisions/0005-explicit-branch-landing.md).

## Recovery after interruption

A resumed agent should be able to recover from the named handoff, its durable references, the current
Taskman Task, thread, blockers, and freshly inspected workspace and version-control state. If those are insufficient,
repair the missing persistence mechanism as part of closeout rather than relying on the prior conversation.

## Codex compaction reminder

The global Codex `SessionStart` hook matches `^compact$` and reads
`~/.agents/after-compaction.txt` into developer context before the next model request.
It applies to root-session compaction, including automatic compaction during a turn.

The reminder asks the agent to recover the objective, constraints, current state and pending
decisions from authoritative sources and existing checkpoints before continuing. Missing context
is not evidence of completion or authorization. Avoid repeating completed work. The reminder
supplements durable checkpoints; it cannot recover information that was never persisted.

The version-controlled reminder lives at `~/.agents/after-compaction.txt`.
`~/.agents/hooks.json` provides a compaction-only example; merge it into the live
`~/.codex/hooks.json` rather than replacing existing integrations. The hook command is
`cat "$HOME/.agents/after-compaction.txt"` with a five-second timeout. After changing the
command, re-establish its trust and verify that existing hooks remain enabled and trusted.
See the [official hook reference](https://learn.chatgpt.com/docs/hooks#sessionstart).
