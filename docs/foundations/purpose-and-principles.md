# Purpose and principles

## Mission

Improve human-agent working processes by designing a system that helps people and agents discover
useful work, delegate bounded units, verify outcomes, persist state, and resume intelligently.

This repository is the curated entry point for that system. It should let a new agent orient itself
quickly, find only the context it needs, and leave the system more useful than it found it.

## Scope

The repository may own:

- system maps and integration boundaries;
- durable process guidance and workflow definitions;
- loop contracts, evaluations, and experiment records;
- decisions and rationale;
- reusable skills, scripts, plugins, templates, checks, and orchestration support.

It references rather than absorbs raw personal notes, external task state, and Orca runtime state.

## Principles

1. **Curate, do not accumulate.** Preserve conclusions, evidence, and useful provenance rather than transcripts or indiscriminate copies.
2. **One authority per fact.** Name the system of record and link to it; avoid competing canonical versions.
3. **Progressive disclosure.** Entry points, always-loaded instructions, and indexes state the
   trigger, purpose, and link needed to route agents to the smallest sufficient context. Keep
   conditional procedures and operational detail in the referenced canonical owner; do not copy
   them into always-loaded surfaces merely to improve discoverability.
4. **Judgment remains scarce.** Automate execution before automating consequential choices.
5. **Evidence before completion.** Define what proves an outcome and let verification reject weak results.
6. **Maker and grader diverge with risk.** Use a fresh or independent verifier for consequential work.
7. **Parallelism requires boundaries.** Delegate only separable work and give writable artifacts one owner.
8. **State outlives sessions.** Important decisions, results, and next actions needed for recovery
   must survive conversation loss.
9. **Ratchet from failure.** Turn repeated mistakes into the smallest durable rule, check, example, or tool.
10. **Earn automation.** Test a process manually and measure its friction before encoding it.
11. **Describe roles, not people.** Keep authored guidance reusable by expressing authority and
    responsibility through roles rather than personal names, accounts, or absolute home paths.

## Person-agnostic operating language

Use `requester` for the person defining the current task, `operator` for the person controlling a
run and its consequential actions, `maintainer` for repository-policy ownership, and `reviewer` for
independent judgment. Do not hardcode a particular person as the repository's audience, owner, or
gatekeeper.

Specific attribution is acceptable only when it is itself factual provenance, such as a source
citation, legal attribution, Git authorship, or generated task metadata. Provenance must not grant
repository authority or alter workflow behavior. Apply this principle to new and revised authored
artifacts and repair person-specific language when encountered.

## What success looks like

- A fresh agent can identify the relevant guidance without scanning the entire repository.
- The operator is interrupted for decisions that need judgment, not routine coordination.
- Delegated work has clear ownership, evidence, and recovery paths.
- Important knowledge does not remain trapped in chat.
- Repeated friction produces observable improvements in the surrounding system.
