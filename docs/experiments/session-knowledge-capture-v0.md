# Session knowledge capture v0

**Status:** Trial complete; workflow retained  
**Outcome:** [Decision 0007](../decisions/0007-retain-knowledge-capture-workflow.md) retained and
reclassified the tested practice as the [knowledge-capture workflow](../workflows/knowledge-capture.md).

## Hypothesis

A short root guide, one-line hierarchical indexes, explicit system boundaries, and a formalized
closeout process will let fresh agents find relevant context quickly while reducing knowledge loss
and unnecessary human interruption. The underlying workflow was provisionally accepted; this
experiment determined whether to retain, revise, or automate any part of it.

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
| 1 | Map the Agents repository and skillset resources | `AGENTS.md` → systems index and authority decision → `~/.agents/AGENTS.md`/README → installed CLI and collection guide | Added the fifth external-system profile and boundary | Initial draft mixed durable capability knowledge with live state; human review established an explicit runtime-state boundary. |
| 2 | Correct Taskman's operational boundary and integration direction | `AGENTS.md` → Taskman system profile → foundation routing and authority decision → relevant research backlog and `br` issue | Reconciled intended authority with current unusable implementation | Human-provided implementation facts showed that prior wording could route agents to a system that cannot yet manage real tasks. |
| 3 | Design resumable workstream handoffs | `AGENTS.md` → session lifecycle and persistence policy → existing handoff skill → accepted decision and workflow → active handoff | Added indexed short-lived resume state without changing durable authority | Human review rejected full-path command syntax; workstream slugs are now the public interface. |
| 4 | Implement and forward-test workstream handoff commands | `AGENTS.md` → handoff index and checkpoint → decision and workflow → `br` issue → `~/.agents` guidance and skill baseline | Passed implementation, independent review, and isolated command tests | Validation caught malformed frontmatter; independent review found two wording ambiguities, both repaired. The five-run trial now requires a human retain, revise, automate, or reject decision. |

### Run 0 evidence

- **Authority and routing:** Correctly identified all five system boundaries and every requested persistence destination.
- **Context selection:** Used hierarchical indexes and scoped documents; did not scan unrelated files.
- **Avoidable human interruptions:** None; the fresh agent completed the orientation without questions.
- **Delegation collision or rework:** No collision; both verification assignments were read-only. Review findings caused intentional coordinator repairs.
- **Knowledge initially at risk:** Ambiguities around thresholds, source-review status, canonical precedence, rollback ownership, and provisional versus validated practice were surfaced and persisted here or in canonical documents.
- **Index or routing repair:** Added naming/admission rules, generated-state exceptions, and the root `.gitignore` entry; clarified when `br` discovery applies.
- **Remaining uncertainty:** One orientation baseline is not evidence that the workflow reduces friction across materially different sessions.

### Run 1 evidence

- **Authority and routing:** Added `~/.agents` as authority for the manager, collections, locks, activation, and exposure state; retained this repository as authority for cross-system selection guidance.
- **Context selection:** Used the systems index, authority decision, external repository guidance, current CLI help, and collection comparison; ignored generated history and caches.
- **Avoidable human interruptions:** None; the requested source and desired destination were explicit.
- **Delegation collision or rework:** None; the task was small, serial, and read-only outside this repository, so no delegation was warranted.
- **Knowledge initially at risk:** The distinction between selecting one active collection and exposing multiple collections to an agent, plus the intended roles of the named skillset resources.
- **Index or routing repair:** Added the system profile and index entry; updated the root summary, operating model, persistence routing, authority decision, and source map.
- **Human correction:** Active sets, projections, exact counts, and diagnostic health are live data owned by `~/.agents`; the initial persisted snapshot was removed and replaced with query-at-use guidance.
- **Remaining uncertainty:** The task-to-skillset selection guidance has not yet been evaluated through repeated use.

### Run 2 evidence

- **Authority and routing:** Preserved Taskman's intended ownership of high-level commitments while making its present non-operational status explicit.
- **Context selection:** Followed the Taskman system profile to foundation routing, the authority decision, research backlog, and existing cross-system integration issue.
- **Avoidable human interruptions:** None; the operator supplied the authoritative implementation
  correction and intended integration direction.
- **Delegation collision or rework:** None; the changes were tightly coupled documentation updates with one owner.
- **Knowledge initially at risk:** The implemented feature boundary, the provisional Auggie ACP choice, likely Orca replacement, and the need for an agent-facing CLI.
- **Index or routing repair:** Prevented agents from attempting Taskman writes, browser automation, or direct database access before a supported interface exists.
- **Remaining uncertainty:** The first CLI contract and the future Orca integration boundary still require design and implementation in the Taskman project.

### Run 3 evidence

- **Authority and routing:** Kept durable knowledge and task state in canonical documents and `br`; introduced handoffs only for short-lived resume bookkeeping.
- **Context selection:** Used the session lifecycle, persistence policy, current personal handoff skill, and one comparison skill rather than scanning unrelated resources.
- **Avoidable human interruptions:** One useful correction established that callers use a workstream slug, not a repository path or extension.
- **Delegation collision or rework:** None; the decision, workflow, indexes, and first handoff were tightly coupled.
- **Knowledge initially at risk:** The directory-versus-file rationale, slug-resolution contract, ambiguity behavior, cleanup rule, and required `status` and `resume` counterparts.
- **Index or routing repair:** Added a dedicated operational index and made resume navigation explicit from root guidance.
- **Remaining uncertainty:** The global skills and command-resolution behavior still need implementation and fresh-session tests.

### Run 4 evidence

- **Authority and routing:** Kept the accepted workflow and experiment evidence in this repository,
  implementation in the global personal skillset, execution state in `br`, and short-lived recovery
  state in the indexed handoff.
- **Context selection:** Resolved the named handoff through its index, followed only its decision,
  workflow, issue, and personal-skill references, then refreshed live task and workspace state.
- **Avoidable human interruptions:** None; the explicit `$resume handoff-system` request satisfied the
  recorded implementation gate, and no additional discoverable context was requested from the
  operator.
- **Delegation collision or rework:** No collision; the independent verifier was read-only and each
  forward-test writer used a separate temporary fixture.
- **Knowledge initially at risk:** Resume must update only the stale owner instead of mutating durable
  state to match a stale handoff, and handoffs should preserve material skill requirements. Both are
  now explicit in the skills.
- **Index or routing repair:** Added manually invoked `status` and `resume` skills to the already
  exposed personal collection; completed-handoff cleanup removes the operational index entry.
- **Verification:** All three skills passed structural validation. Isolated tests covered named
  create, update, status, and resume; bare zero, one, and many selection for status and resume;
  unknown status fields; stale-state refresh; and completion cleanup.
- **Remaining uncertainty:** The trial has reached five runs. Retaining, revising, partly automating,
  or rejecting the formal loop remains an explicit human decision.

### Post-run closeout learning

After Run 4, comparison with the preceding workstreams showed that several technically ready branches
had been landed automatically, while the final branch remained open after an explicit instruction to
commit and push. Human review established that the earlier landings conflated readiness with
authorization. [Decision 0005](../decisions/0005-explicit-branch-landing.md) now requires agents to
separate technical readiness from publication and landing authority. Its 2026-07-31 amendment
requires explicit authorization or an accepted policy before publication as well as a separate
landing authorization. This is additional closeout evidence from the completed trial, not a sixth
qualifying run.

Reviewing that decision exposed a second portability failure: several authored artifacts named the
original operator as the permanent gatekeeper. [Decision 0006](../decisions/0006-person-agnostic-guidance.md)
now requires role-based language throughout authored guidance and adds a closeout check for personal
identifiers. This is another post-run repair rather than an additional qualifying run.

Cross-repository closeout then revealed that new work had been pushed to a stale local branch whose
remote branch and review were already merged and deleted. The push accidentally recreated the old
remote branch. Decision 0005 now also requires refreshing the target, remote branches, and review
state before selecting and publishing a purpose-named or confirmed-open branch. The affected commits
were preserved on correctly scoped branches and the obsolete remote branch was removed. This is a
third post-run closeout repair, not an additional qualifying run.

## Decision after trial

The maintainer retained the practice because the five runs demonstrated clear value and did not
justify rejection or repetition of the same experiment. Decision 0007 reclassified it as an
implicitly triggered, manually executed workflow: meaningful learning, decisions, research
progress, and process or tooling changes trigger capture as part of the current work. It is not
suited to scheduled execution. Minor evidence-backed adjustments may be made during use without
rerunning v0; material changes can receive a new bounded experiment when warranted.

Indexed retrieval is the complementary side of the same system. It remains part of session
orientation rather than a separate contract: agents descend through hierarchical indexes to the
smallest authoritative context, and discovery failures trigger targeted navigation repairs.
