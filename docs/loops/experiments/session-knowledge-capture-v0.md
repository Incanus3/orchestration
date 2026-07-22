# Session knowledge capture v0

**Status:** Running  
**Contract:** [session knowledge-capture loop](../contracts/session-knowledge-capture.md)

## Hypothesis

A short root guide, one-line hierarchical indexes, explicit system boundaries, and a formalized
closeout loop will let fresh agents find relevant context quickly while reducing knowledge loss and
unnecessary human interruption. The underlying workflow is provisionally accepted; this experiment
determines whether to retain, revise, or automate any part of it.

## Trial

Run the manual contract for at least three and at most five materially different sessions before
deciding whether to retain, revise, automate, or reject it.

For each session, record:

- task type and context path used;
- whether the agent found the right authoritative documents without broad scanning;
- missing, stale, duplicated, or ambiguous guidance;
- avoidable human interruptions;
- delegation collisions or rework;
- durable findings initially at risk of remaining in chat;
- index or routing repairs made;
- overall result and evidence.

## Success criteria

- A fresh agent can explain the repository purpose and all five system boundaries from indexed documents.
- A fresh agent can route a workflow, loop, decision, research finding, short task, and high-level task correctly.
- Material sessions finish with no known durable decision or follow-up trapped only in chat.
- No delegated writers collide on the same artifact.
- Human interruptions concern real judgment or authority rather than discoverable repository context.
- Index maintenance remains small enough to perform in the same change as the content update.

## Stop or revise when

- agents repeatedly need to scan most of the repository;
- indexes become duplicated prose or fall out of sync;
- persistence work costs more than the context it saves;
- system boundaries cannot be applied consistently;
- the loop encourages documentation volume without improving decisions or recovery.

## Run log

| Run | Task | Context path | Result | Friction or repair |
| --- | --- | --- | --- | --- |
| 0 | Fresh-context foundation orientation | `AGENTS.md` → hierarchical indexes → scoped system/foundation/workflow/loop/decision docs → relevant `br` issue | Passed core routing; repairs applied | Clarified `br` discovery threshold, material/consequential terms, time-horizon routing, naming, dated snapshots, and provisional-vs-validated status. |

### Run 0 evidence

- **Authority and routing:** Correctly identified all five system boundaries and every requested persistence destination.
- **Context selection:** Used hierarchical indexes and scoped documents; did not scan unrelated files.
- **Avoidable human interruptions:** None; the fresh agent completed the orientation without questions.
- **Delegation collision or rework:** No collision; both verification assignments were read-only. Review findings caused intentional coordinator repairs.
- **Knowledge initially at risk:** Ambiguities around thresholds, source-review status, canonical precedence, rollback ownership, and provisional versus validated practice were surfaced and persisted here or in canonical documents.
- **Index or routing repair:** Added naming/admission rules, generated-state exceptions, and the root `.gitignore` entry; clarified when `br` discovery applies.
- **Remaining uncertainty:** One orientation baseline is not evidence that the workflow reduces friction across materially different sessions.

## Decision after trial

After three to five runs, record the outcome in `docs/decisions/`: retain manually, revise and rerun,
automate a stable subset, or reject. Automation is not the default conclusion.
