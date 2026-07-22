# 0001: Hierarchical indexed information architecture

**Status:** Accepted  
**Date:** 2026-07-22

## Context

The repository must serve as the main entry point for humans and agents while remaining concise,
grep-friendly, and able to grow from documentation into executable tooling. A flat document pile is
easy to start but expensive to navigate; a deep speculative taxonomy creates empty structure and
false certainty.

## Decision

- Root `AGENTS.md` is a short agent-facing router and working contract.
- Root `INDEX.md` maps the repository; every content directory has its own `INDEX.md`.
- Each index entry occupies one line and states the link, purpose, and when to use it.
- Documentation is grouped by durable role: foundations, systems, workflows, loops, research, and decisions.
- Loop contracts and loop experiments remain separate so proposed automation is not mistaken for validated practice.
- Executable resources live under `tools/` and are created only when a concrete artifact exists.
- Agents follow indexes to the smallest sufficient context rather than loading the whole repository.

## Consequences

Every file addition, move, or removal requires a parent-index update. Some navigation text is
duplicated intentionally in indexes, but substantive guidance should have one canonical home. New
categories require evidence that existing roles cannot express the material cleanly.

## Rejected alternatives

- Per-directory `README.md`: useful for hosting-site rendering, but less explicit as a machine-routed index.
- One root-only index: simpler initially, but grows into a high-churn catalog and weakens local discoverability.
- Pre-creating every possible tool category: rejected until real artifacts justify the structure.
