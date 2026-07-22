# br

## Role and authority

`br` is the repository-local, agent-oriented execution tracker. Its primary state is SQLite under
`.beads/`, with JSONL export for durable handoff. It never performs version-control operations.

Within this repository, `br` is authoritative for bounded executable work, dependency relationships,
claim/status state, coordination diagnostics, and completion evidence. Markdown remains authoritative
for knowledge and accepted process.

## Use `br` for

- tasks expected to fit within one session or a short sequence of sessions;
- work decomposition and dependency ordering;
- ready-work discovery and explainable scheduling;
- agent claims, status, comments, audit history, and gates;
- follow-ups found during research, implementation, or verification.

Do not turn every observation into an issue. First decide whether it is actionable.

## Agent entry points

```text
br capabilities --format json
br ready --json
br coordination status --json
br show <id> --json
```

Claim before performing tracked work, keep issue scope bounded, and close with specific evidence.
Use machine-readable output in automation. Keep `.beads` state and the repository changes that satisfy
it together in version control.

## Boundary with Taskman

- Taskman answers: “What meaningful outcome do I intend to accomplish?”
- `br` answers: “What bounded executable work is ready here, and what does it depend on?”

The mapping may be one Taskman task to many `br` issues. It should remain explicit and must not create
automatic completion propagation until separately designed and tested.

## Open integration questions

- Which labels, templates, gates, and workflow states best support this repository.
- How Orca orchestration task state should reference rather than duplicate `br` issue state.
- What evidence format should be required for different issue types.
