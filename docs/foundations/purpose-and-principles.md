# Purpose and principles

## Mission

Improve Jakub's working process by designing a system that helps humans and agents discover useful
work, delegate bounded units, verify outcomes, persist state, and resume intelligently.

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
3. **Progressive disclosure.** Indexes route agents to the smallest sufficient context.
4. **Judgment remains scarce.** Automate execution before automating consequential choices.
5. **Evidence before completion.** Define what proves an outcome and let verification reject weak results.
6. **Maker and grader diverge with risk.** Use a fresh or independent verifier for consequential work.
7. **Parallelism requires boundaries.** Delegate only separable work and give writable artifacts one owner.
8. **State outlives sessions.** Decisions, results, and next actions must survive conversation loss.
9. **Ratchet from failure.** Turn repeated mistakes into the smallest durable rule, check, example, or tool.
10. **Earn automation.** Test a process manually and measure its friction before encoding it.

## What success looks like

- A fresh agent can identify the relevant guidance without scanning the entire repository.
- Jakub is interrupted for decisions that need judgment, not routine coordination.
- Delegated work has clear ownership, evidence, and recovery paths.
- Important knowledge does not remain trapped in chat.
- Repeated friction produces observable improvements in the surrounding system.
