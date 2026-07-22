# Knowledge capture

**Status:** Accepted current workflow  
**Decision:** [0007: Retain knowledge capture as an internally triggered workflow](../decisions/0007-retain-knowledge-capture-workflow.md)  
**Evidence:** [Session knowledge-capture v0](../experiments/session-knowledge-capture-v0.md)

## Purpose

Keep meaningful operating knowledge, decisions, research progress, and process improvements from
remaining only in a conversation or runtime context. Capture the durable result in its existing
canonical owner whenever possible; do not create a transcript archive or duplicate live state.

This is an implicitly triggered, manually executed workflow. Agents run it as part of the work that
produces the information without waiting for a separate request. It is not a scheduled or unattended
loop.

## Triggers

Run the workflow when work in this repository produces or materially changes any of the following:

- a workflow, system boundary, operating rule, or authority assignment;
- a decision, including rejected alternatives whose rationale matters later;
- a tool, reusable skill, template, evaluator, or other supported capability;
- an experiment, loop contract, observed failure mode, or verification result;
- a research finding, unresolved research topic, source synthesis, or important uncertainty;
- actionable follow-up work or a dependency needed to preserve progress;
- short-lived state required to resume an unfinished workstream.

Routine narration, raw command output, transient state, and speculation with no expected future
value do not trigger durable capture. When significance is uncertain and the choice would create a
new canonical practice or substantial documentation, ask the maintainer rather than silently
promoting it.

## Workflow

1. **Identify the durable delta.** State what became known, changed, was decided, or remains open.
   Separate facts, proposals, experiments, and accepted practice.
2. **Find the canonical owner.** Descend through the root and scoped indexes to the smallest relevant
   document. Follow the [persistence policy](../foundations/persistence-policy.md) for destination and
   authority rules.
3. **Update rather than duplicate.** Revise the existing canonical document when its responsibility
   is unchanged. Add a decision when accepted direction or historical rationale must survive. Link to
   external or live authorities instead of copying their mutable state.
4. **Preserve navigation.** When files or child directories are added, removed, renamed, or change
   purpose, walk back through the index path and update every affected `INDEX.md`. Leave an ancestor
   unchanged when its one-line routing entry remains accurate.
5. **Route executable state.** Update repository-local `br` work for bounded actions and
   dependencies. Update the indexed handoff when the workstream remains unfinished; remove it when
   the workstream completes. Identify Taskman-level commitments for operator routing until Taskman
   has a supported operational interface.
6. **Verify the capture.** Check that the durable claim has evidence, links resolve, indexes route to
   the correct owner, accepted and provisional guidance are distinguishable, and modified authored
   guidance uses roles rather than personal identities.

Capture important information immediately when delay risks losing it. Otherwise complete this
workflow during the closeout stage of the [session lifecycle](session-lifecycle.md).

## Retrieval counterpart

Later discovery is the other side of durable capture, but it does not require a separate recurring
contract. Agents orient through `AGENTS.md`, hierarchical indexes, relevant canonical documents,
current task state, and any indexed workstream handoff as defined by the session lifecycle. If that
path cannot recover the necessary context without broad scanning or avoidable human interruption,
treat the failure as a trigger to repair this workflow, the owning document, or its navigation.

## Stop condition

Stop when the meaningful delta is present in one canonical owner, affected navigation and task or
handoff state are current, evidence and uncertainty are explicit, and no durable result is known to
exist only in chat or runtime state.
