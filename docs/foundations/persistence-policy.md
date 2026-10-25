# Persistence policy

## Goal

Preserve durable value from agent sessions without turning the repository into a transcript archive.
Record enough state that a future agent can understand what is true, why it is true, what was tried,
and what should happen next.

## Routing rules

| Information | Canonical destination |
| --- | --- |
| Stable purpose or principle | `docs/foundations/` |
| External system role, interface, or constraint | `docs/systems/` |
| Explicitly or internally triggered human-agent procedure | `docs/workflows/` |
| Recurring process driven by an external signal or schedule, with budgets and stop rules | `docs/loops/` |
| Bounded trial and measured result | `docs/experiments/` |
| Accepted structural or process choice | `docs/decisions/` |
| Source synthesis or unresolved question | `docs/research/` |
| Short-lived workstream resume state | `docs/handoffs/<workstream>.md` |
| Short-horizon repository work | Taskman Task in this repository's bound Project |
| Long-running or real-world commitment | Taskman task, subject to operator authorization and a verified CLI/backend connection |
| Raw reference or exploratory personal note | `~/Notes`, normally linked rather than copied |
| Runtime workspace, terminal, or agent state | Orca |
| Global skillset tool, collection, lock, activation, or agent-projection state | `~/.agents` |

Short-horizon work is bounded to this repository and expected to complete within one session or a
small sequence of sessions. A high-level commitment represents an outcome that remains meaningful
beyond those execution steps, spans projects or real-world work, or needs human priority and lifecycle
management. [Decision 0009](../decisions/0009-registered-repository-task-tracking.md) makes Taskman
authoritative for this repository's task records. Verify `taskman repo show --json`; missing or invalid
bindings, failed lookup, or unavailable backends stop affected tracking operations. Report the
configuration or access problem rather than using another queue. Explicit task assignment permits
bounded updates, evidence comments and In Progress/In Review; terminal and material scope/priority
decisions remain operator-controlled. Taskman exposes an authenticated CLI, but the installed
executable and skill may lag behind it. Identifying a Taskman-level commitment is a routing decision,
not authorization to create it or alter its lifecycle. Verify the intended backend and current
interface before a write. When uncertain, propose the routing rather than silently duplicating the
item.

## What to persist

Meaningful learnings, decisions, conclusions, guidance changes, evidence syntheses, constraints, and
other relevant information worth keeping beyond the current work must have clear canonical owners
under `docs/`, outside `docs/handoffs/`. Information is worth keeping when it can materially affect
future decisions, behavior, authority, verification, recovery, or resumption. This applies whether
the information first appears in a conversation, plan, Taskman Task, evidence comment, handoff, command
result, or implementation session. Root guidance and indexes may summarize or route to that owner,
but they must not be the only place where the information is preserved.

If no suitable owner exists, create one in the appropriate `docs/` category only when the
information establishes a genuinely new responsibility; otherwise update the existing canonical
document. Keep task state in Taskman, runtime state in Orca, raw sources in their owning source
library, and short-lived resume delta in `docs/handoffs/`. Those systems may link to durable
information but do not replace its canonical documentation.

- new facts that change how a system should be used;
- decisions and the rejected alternatives that matter later;
- experiment hypotheses, observations, evidence, and conclusions;
- discovered risks, constraints, failure modes, and recovery paths;
- actionable follow-ups with enough context to resume;
- changes to current workflows, authority boundaries, or verification requirements.

Do not persist greetings, routine progress narration, duplicated command output, speculative ideas
with no expected future value, or complete chat transcripts.

## Session closeout

Before declaring material work complete:

1. Run the [knowledge-capture workflow](../workflows/knowledge-capture.md) for relevant information
   worth retaining from planning or execution and update its canonical owner under `docs/`, outside
   `docs/handoffs/`.
2. Record a decision if accepted direction or ownership changed.
3. Update every affected parent `INDEX.md`.
4. Create or update bounded follow-up work in Taskman; observe assignment
   and operator-decision boundaries from decision 0009.
5. Update a workstream handoff when work will continue; remove it when the workstream is complete.
6. Identify any Taskman-level commitment without silently creating one unless authorized.
7. Record verification evidence and unresolved uncertainty.
8. Check modified authored artifacts for personal identifiers; use repository roles unless factual
   attribution is necessary.
9. Summarize the outcome, not the conversation.

If nothing relevant was learned that is worth retaining beyond the current work, it is valid to make
no documentation change.

## Supersession

Update canonical documents in place when their role is unchanged. When historical rationale matters,
add a decision record and mark the old guidance as superseded with a link to the replacement. Never
leave two documents claiming current authority over the same behavior.

## Naming and admission

- Use descriptive lowercase kebab-case filenames.
- Name stable workflows and loop contracts for the process, without dates or versions.
- Name experiment files `<practice-name>-vN.md` and keep each bounded trial in one file.
- Name decisions `NNNN-short-title.md` using the next available sequence number.
- Create a new document only for a new canonical responsibility; otherwise update the existing owner.
- Add the file and its one-line parent-index entry in the same change.
