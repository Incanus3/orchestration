# Agents repository and skillsets

## Role and authority

The repository checked out at `~/.agents` owns two related resources:

- the Linux/Python `skillset` CLI for managing named global skill collections;
- the current managed and hand-maintained skillsets stored under `~/.agents/skillsets`.

It is authoritative for the tool implementation, collection contents, upstream lock metadata,
activation links, and Codex or Claude Code exposure registrations. This orchestration repository owns
the cross-system operating guidance and evaluation of when a collection should be used. A
repository-specific skill may be developed here, but moving it into the global reusable catalog must
be an explicit promotion into `~/.agents`; do not maintain competing canonical copies.

Treat `~/.agents` as read-only unless the user's task explicitly includes changing the tool or its
collections.

## `skillset` capability map

| Capability | Commands | Current behavior |
| --- | --- | --- |
| Adopt an installation | `init` | Converts existing global skills and lock metadata into the first named collection; refuses ambiguous partial layouts. |
| Create collections | `create` | Creates empty, cloned (`--from`), manual (`--manual`), and optionally immediately active (`--use`) collections. |
| Switch collections | `use` | Atomically retargets the stable `active`, `skills`, and lock aliases, with recovery intent for interrupted activation. |
| Maintain lifecycle | `rename`, `remove` | Renames collections transactionally and removes only inactive collections after confirmation. |
| Inspect state | `list`, `current`, `show` | Lists collections, prints the single active name, and validates/displays skill metadata without following skill symlinks. |
| Expose to Codex | `codex enable|disable|list` | Adds whole-collection absolute links globally or per project; multiple non-colliding collections may be visible concurrently. |
| Expose to Claude Code | `claude enable|disable|list` | Projects direct skill links plus ownership registrations globally or per project; rerunning enable reconciles owned links. |
| Delegate upstream management | `skills ...` | Runs the upstream `skills` CLI under the manager's locks, injects global scope for lock-aware commands, and refuses those commands for manual sets. |
| Diagnose and recover | `doctor [--fix]` | Aggregates structural, alias, metadata, lock, and interrupted-operation findings; fixes only a narrow set of lossless omissions after confirmation. |
| Shell integration | `completions` | Emits Bash, Zsh, or Fish completion scripts, including dynamic collection-name completion. |

The CLI also supports an alternate `HOME` and an optional external absolute skillsets directory. It
uses advisory locks for management and delegated upstream commands. Managed collections carry
upstream `.skill-lock.json` metadata; manual collections have a `.skillset-manual` marker and are
maintained directly.

## Managed-skill authority

Treat a skill inside a managed collection as a replaceable projection, not an authoritative working
copy. Its `.skill-lock.json` entry identifies the owning upstream source, and a later delegated
`skillset skills update` may replace local content. Inspect managed files when diagnosing behavior,
but do not edit them directly or treat a clean local patch as durable.

Refresh managed content through `skillset` while the intended collection is active. When the skill
belongs to another tool that exposes a build-matched contract, such as Orca's
`skills get <topic> --full --json`, consult that contract at the point of use because the projected
collection may lag the installed runtime. Make lasting behavior changes in the upstream owning
repository or its supported contribution path. This orchestration repository may record
cross-system operating guidance, evidence, and routing rules, but must not maintain a competing copy
of an upstream-managed skill.

## Skillset catalog

| Skillset | Maintenance | Intended use |
| --- | --- | --- |
| `always-on` | Upstream-managed | Small baseline collection for general routing and operations: code review, desktop computer use, skill discovery, version control, Orca CLI, and structured orchestration. |
| `personal` | Hand-maintained | Explicit personal workflows for characterization/refactoring, review, Beads, feature status, handoffs, commits, mail analysis, session summaries, and task management. |
| `obra` | Upstream-managed | Strict process-enforcing development: brainstorming, planning, worktree isolation, TDD, subagents, debugging, review, and completion verification. |
| `osmani` | Upstream-managed | Broad production engineering across requirements, specs, implementation, APIs/UI, security, performance, observability, CI/CD, migration, and launch. |
| `pocock` | Upstream-managed | Collaborative shaping, domain and interface design, prototypes, TDD, architecture, multi-session handoffs, issue triage, and large-work navigation. |
| `ralph-tui` | Upstream-managed | Producing Ralph TUI PRDs and converting them into Beads or `br` execution graphs. |

The detailed Obra/Osmani/Pocock comparison lives at
`~/.agents/docs/guides/skillset-comparison.md`.

## Runtime-state boundary

Do not persist active-set, enabled-projection, exact skill-count, lock-health, or diagnostic snapshots
in this repository. They are live data owned by `~/.agents` and become stale independently of the
process knowledge here. Query them at the point of use:

```text
skillset current
skillset list --verbose
skillset codex list --verbose
skillset claude list --verbose
skillset doctor
```

Project-local Codex and Claude registrations are intentionally not globally indexed, so run the
agent-specific list command from the project whose exposure matters.

## Selection guidance

- Keep `always-on` small and broadly applicable because it is loaded routinely.
- Use `personal` for explicitly invoked personal procedures rather than automatic general routing.
- Use Pocock when the main uncertainty is what to build, Obra when settled work needs strict execution
  rails, and Osmani as the broad production-engineering collection.
- Use Ralph TUI only when the intended execution path actually uses its PRD-to-task workflow.
- Enable multiple collections concurrently only after checking direct skill-name collisions and
  context cost; switching the active set and exposing a set to an agent are distinct operations.

## Open integration questions

- Which collections should be exposed globally versus only inside selected projects.
- Whether this orchestration repository should maintain a compact selection policy or an evaluated
  task-to-skillset routing matrix.
- How skill usage, usefulness, overlap, and context cost should be measured before consolidating or
  promoting skills.
