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
| Short-horizon executable work | Repository-local `br` issue |
| Long-running or real-world commitment | Taskman task once operational; currently identify it for human routing |
| Raw reference or exploratory personal note | `~/Notes`, normally linked rather than copied |
| Runtime workspace, terminal, or agent state | Orca |
| Global skillset tool, collection, lock, activation, or agent-projection state | `~/.agents` |

Short-horizon work is bounded to this repository and expected to complete within one session or a
small sequence of sessions. A high-level commitment represents an outcome that remains meaningful
beyond those execution steps, spans projects or real-world work, or needs human priority and lifecycle
management. Taskman does not yet provide a usable task-management interface, so identifying a
Taskman-level commitment is currently a routing decision, not authorization or an instruction to
store it there. When uncertain, propose the routing rather than silently duplicating the item.

## What to persist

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

1. Run the [knowledge-capture workflow](../workflows/knowledge-capture.md) for meaningful durable
   findings and update their canonical owner.
2. Record a decision if accepted direction or ownership changed.
3. Update every affected parent `INDEX.md`.
4. Create or update `br` issues for bounded follow-up work and dependencies.
5. Update a workstream handoff when work will continue; remove it when the workstream is complete.
6. Identify any Taskman-level commitment without silently creating one unless authorized.
7. Record verification evidence and unresolved uncertainty.
8. Check modified authored artifacts for personal identifiers; use repository roles unless factual
   attribution is necessary.
9. Summarize the outcome, not the conversation.

If nothing durable was learned, it is valid to make no documentation change.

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
