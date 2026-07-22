# Session knowledge-capture loop

**Status:** Experimental formalization of the provisional session workflow  
**Experiment:** [session knowledge capture v0](../experiments/session-knowledge-capture-v0.md)

The underlying session and persistence rules are current provisional practice by explicit human
decision. This contract tests whether formal recurrence, evidence, and review make that practice
effective and stable enough to retain or partly automate; it is not yet a validated loop.

## Contract

| Field | Value |
| --- | --- |
| Purpose | Reduce session reorientation and knowledge loss while preserving human judgment. |
| Trigger | Manual start of a material session in this repository. |
| Discovery source | Root indexes, relevant canonical docs, relevant `br` work when the request may be tracked, workspace state, and the user's request. |
| Allowed actions | Read scoped sources; edit this repository; manage local `br` work; run checks; delegate bounded work. |
| Forbidden actions | Silent external writes, Taskman lifecycle changes, irreversible actions, or automatic promotion of experiments. |
| Handoff unit | One bounded question or artifact with acceptance criteria and named ownership. |
| Isolation | Read-only helpers may share context; independent writers use separate workspaces when collision is possible. |
| Context packet | Desired outcome, relevant indexed sources, constraints, writable scope, evidence, stop and escalation rules. |
| Executor | Main agent or delegated bounded worker. |
| Verifier | Proportional self-check for ordinary material artifacts; fresh or independent review for consequential work; deterministic checks where available. |
| Evidence required | Acceptance-criteria mapping, check results, indexed durable changes, and explicit uncertainty. |
| State/memory | Canonical repository docs, `br` issues, short-lived indexed workstream handoffs, version-control state, and Orca runtime state for active execution. |
| Stop condition | Requested outcome verified, durable knowledge routed, indexes current, and follow-ups captured. |
| Retry/budget limits | No blind retries; after two equivalent failures, diagnose or escalate before another attempt. |
| Human checkpoint | Intent, priorities, scope expansion, irreversible/external action, residual risk, and practice promotion. |
| Escalation rule | Stop when missing authority or ambiguity can materially change the outcome or blast radius. |
| Rollback/undo | Revert only edits positively attributed to the current task through the active version-control system; preserve pre-existing or user-owned changes, ask when ownership is ambiguous, and do not overwrite external authorities. |

## Manual run

1. Orient through `AGENTS.md` and indexes.
2. Discover current relevant work and state, including `br ready` when the request may be tracked.
3. Bound the task and human gates.
4. Execute directly or delegate separable units.
5. Verify against the agreed evidence.
6. Persist findings, decisions, and follow-ups.
7. Update the experiment log during the initial trial.
8. Stop and return the outcome to the requester.

## Automation gate

Do not schedule this loop until the v0 experiment demonstrates that its inputs, outputs, human gates,
and closeout behavior are stable. Any automation proposal must add explicit time, cost, retry, and
failure-notification limits.
