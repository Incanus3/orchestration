# Taskman and `br` capability map

**Reviewed:** 2026-09-26  
**Scope:** Installed `br` 0.7.0; Taskman checkout at `~/Projects/elixir/taskman`, its
source-bundled skill, and its checkout-local `./taskman` 0.2.0 executable. This is an interface
inventory and gap assessment, not a decision to make Taskman behave like a repository execution
tracker.

## Evidence and limits

- `br --help`, `br capabilities --format json`, `br robot-docs guide`, relevant leaf help, and
  `br version --json` establish the installed `br` command surface. Its reported build commit is
  `2fbc2b7e29bb7ed6510683f7bcbec95ceac61daf`; the optional MCP feature is **not** in this
  binary. The [upstream repository](https://github.com/Dicklesworthstone/beads_rust) is the product
  source, but the local binary is the version-specific evidence here.
- `./taskman --help`, group and leaf help, `priv/taskman_cli_skill/SKILL.md`,
  `lib/taskman/cli/registry.ex`, `lib/taskman_web/router.ex`, and
  `docs/planning/roadmap.md` establish the current checkout surface. The checkout has base commit
  `2fd2c51bb251c38d26d5d79c77d906b422fe9e09` plus an applied local stack ending at
  `158184d73bec6f05cedadfb088177a0b7b7bd8e7`; its reported upstream is two commits ahead.
- The `taskman` command on PATH is an older **0.1.0** escript and the installed
  `~/.codex/skills/always-on-m/taskman-cli/SKILL.md` describes that older surface. The checkout's
  `./taskman` is **0.2.0** and its bundled skill includes authentication, configuration, parentage,
  hierarchy, filters, and sorting. Install/update the executable and skill deliberately before
  relying on bare `taskman` in automation.
- `./taskman projects list --json` returned status 7, `authentication_required`, because no API
  key is configured. Backend behavior was therefore not exercised. The map identifies the
  checkout's implemented and documented interfaces, not a verified live deployment.
- The orchestration repository initially returned `SCHEMA_MISMATCH`: installed `br` expects
  schema 19 and `.beads/beads.db` was schema 16. On 2026-09-26, a reviewed
  `br doctor migrate-schema` plan was applied with attestation and SQLite integrity checks.
  The newer JSONL closure of `orch-fru` was imported into the database, matching
  [the recorded Orca experiment](../experiments/orca-manual-dispatch-retry-v1.md).
  `br sync --status --json` now reports healthy and synchronized state, and `br ready --json`
  succeeds. Scoped doctor repairs refreshed the stale merge anchor and retired two aged July
  recovery backups. `br doctor --json` now reports healthy with no warnings.
- An isolated disposable `br` 0.7.0 workspace verified comment, notes, status-transition,
  close-reason, `show`, `audit log`, search, and JSONL export behavior on 2026-09-26. It did not
  touch the orchestration tracker.

## Current command surfaces

| Area | `br` 0.7.0 | Taskman checkout CLI 0.2.0 |
| --- | --- | --- |
| Storage and scope | Repository-local SQLite under `.beads/`, with JSONL export/import/merge; no server required. | Server-backed PostgreSQL through `/api/v1`; ordinary CLI commands require a running backend and API key. Projects share one Taskman workspace. |
| Core records | Create, show, update, list, search, close, reopen, delete, and quick-capture issues; type, priority, status, assignee, owner, due/defer dates, estimate, acceptance criteria, prerequisites, notes, agent context, and external reference. | List/show/create Projects; list/show/create/rename nested Lists; list/show/create/update/move Tasks. Tasks have title, description, six lifecycle states, five priorities, optional due date-time, Project/List location, and optional same-Project parent. No CLI deletion yet. |
| Relationships | Parent-child, blocking, related, and other dependency types; add/remove/list/tree/cycle checks and graph views; epics. | Same-Project parent-child Task hierarchy with `tasks hierarchy`; List nesting and Task location are separate. Other Task relationship types are planned. |
| Discovery | `ready`, `blocked`, `stale`, `search`, `list`, `count`, `stats`, saved `query`, `scheduler`, and `coordination status`; rich status/priority/type/label/assignee/parent filters. | `tasks list` at Project or List scope, optional descendants, repeatable status filter, and ID/title/status/priority/location sorting. No search or computed ready/blocked queue. |
| Execution evidence | Atomic `update --claim`; comments, issue events, audit interactions, actor/agent attribution, close reasons, gates, capacity exemptions, and coordination diagnostics. | Explicit Task update and hierarchy inspection. Task lifecycle changes remain a human decision; no claim, assignee, comments/activity API, gate results, or agent-session records through the CLI. |
| Automation contract | JSON/TOON machine output, `capabilities`, `schema`, `robot-docs`, typed exits, completion generation, diagnostics/repair, and explicit sync. | Readable default or one JSON `data` envelope on success; diagnostics and failed envelopes on stderr; group/leaf help, Bash/Fish completions, onboarding, bundled skill installer, and stable CLI exit categories. |
| Configuration and access | Local `.beads` discovery and policy/config files; `br` does not run Git operations. | `--api-url` / `TASKMAN_API_URL` / XDG config URL; `TASKMAN_API_KEY` / XDG config key; `config set-url`, non-echoing `set-key`, redacted `show`. Hosted access uses the authenticated API. |

Taskman CLI's exact resource commands are `projects list/show/create`, `lists list/show/create/rename`,
and `tasks list/show/hierarchy/create/update/move`. `tasks create` and `update` handle parentage;
`tasks move` changes only the Project/List location. The CLI also has `config set-url/set-key/show`,
`completions bash/fish`, `agent onboarding`, and `agent skill install [--force]`. The bundled skill
requires exact IDs, inspection before mutation, `--include-descendants` for a whole-Project Task
inventory, and explicit authorization for lifecycle changes. Status 7 means authentication is
missing, rejected, or forbidden; statuses 2–6 distinguish invocation, API/domain, connection,
server/contract, and skill installation failures.

## Important Taskman gaps relative to `br`

These are capability gaps, not an instruction to copy every `br` feature. Taskman's intended owner
is the high-level commitment and human-controlled lifecycle; `br` remains the repository execution
queue.

| Priority for Taskman's intended role | Missing capability | Why it matters and relevant `br` reference |
| --- | --- | --- |
| High | Directed Blocks / Blocked by and symmetric Relates to Task links, with validation and CLI/API operations | Parentage cannot represent prerequisites or contextual links. `br dep` supplies blocking, related, graph, and cycle operations. Taskman's roadmap names these as the next relationship increments. |
| High | Dependency-aware discovery and completion warnings | A status-filtered Task list can include work blocked by another Task; it cannot answer what is actually ready or warn when Done is selected with unresolved blockers. `br ready`/`blocked` derive eligibility from dependencies. Taskman's product specification already calls for a completion warning once blocking links exist. |
| High | Search and useful cross-Project discovery | The CLI requires an exact Project ID and can only list Tasks in one Project/List with status filtering and sorting. It cannot find a Task by text, search across Projects, or provide a saved view of commitments. `br search`, `list` filters, and saved `query` cover these discovery needs. |
| High; selected next focus | Task activity, comments, and evidence references | There is no Task-facing CLI surface for progress notes, review evidence, or a change/activity history. `br comments`, notes, transition comments, close reasons, and its issue event log provide useful reference behavior, subject to the limitations below. Taskman should define its own durable evidence and human-acceptance contract. |
| High for integration | Qualified external references and agent-session links | A Task cannot structurally point to a `br` issue or Orca attempt/workspace through the current CLI/API. `br` has an `external_ref` field, while the proposed cross-system contract needs qualified identity and reconciliation rather than free-text IDs. Taskman's Agent Session integration is explicitly deferred. |
| Medium | Safe deletion and recovery semantics exposed consistently in UI, API, CLI, and skill | Taskman currently has no Project/List/Task deletion command or API route. Its roadmap defers impact preview, recursive rules, and confirmation. `br delete` creates a tombstone and retains history; Taskman has a different permanent-deletion design to deliver. |
| Medium, if agents will pick up Taskman work | Assignment or claim and stale-ownership diagnostics | There is no Task assignee or atomic pickup contract. `br update --claim` and `coordination status` prevent two agents from silently treating one issue as theirs. This gap matters only after Taskman's separate agent integration design settles pickup and runtime boundaries. |
| Medium for automation | Concurrency guards and self-describing machine contracts | Taskman has documented help and JSON envelopes, but no CLI equivalent of `br update --if-unchanged`, `br capabilities`, or `br schema`. Agents must inspect then update without a public conditional-write flag. Add these only where concurrent writers or external clients demonstrate the need. |

`br`-specific local sync, JSONL merge, scheduler, gate engine, labels, capacity exemptions, and
repository diagnostics are valuable in `br` but are not automatic Taskman requirements. Taskman
uses a server and owns different decisions. Where a similar need emerges, design against its own
domain and human gates.

### Focused activity, comments, and notes reference

- `br comments add <id> <text>` (or `--message` / `--file`) appends an author-and-time-stamped
  comment. `--author` overrides the resolved actor. `br comments list <id> --json` (also
  `br comments <id> --json`) returns an array of `{id, issue_id, author, text, created_at}`; the
  command has no pagination or comment-ID lookup. `br show <id> --json` includes comments inside
  its one-element issue array. The CLI exposes no comment edit or delete. `br search <text>`
  matches comment text but returns matching issues, not individual comments; it excludes closed
  issues unless `--all` is passed.
- `br update <id> --notes <text>` replaces the current notes field;
  `--append-notes <text>` appends a line and is a no-op when the field already ends with that text.
  `br show <id> --json` returns current notes and comments; `br list --notes-contains <text>`
  filters by notes substring. These are current fields, not a versioned note history.
- `br update <id> --status <state> --transition-comment <text>` binds a comment to a status
  transition. `br close <id> --reason <text> --transition-comment <text>` stores a distinct close
  reason and comment. `br reopen <id> --reason <text>` also stores the reason as a comment.
- `br audit log <id> --json` returns issue events with type, actor, timestamp, and optional old/new
  values or comment. `br audit summary --days <n> --json` aggregates events by actor. The isolated
  test logged creation, comments, status transitions, and closure, but did **not** log ordinary
  description or notes edits. `br show --json` included notes and comments, but no event history.
  Comments, notes, and close reason appeared in JSONL export; issue events did not.
- `br audit record` and `br audit label` append agent-interaction records to a separate
  `.beads/interactions.jsonl`. They are distinct from `audit log`'s issue events and from Task
  comments. `br history` manages JSONL backups, not a Task activity timeline.

## Next decisions

1. Reconcile the local Taskman executable and skill with the checkout before operational CLI use;
   verify an authenticated read against the intended backend without exposing the key.
2. Deliver and inspect the planned relationship increments before specifying Taskman readiness.
3. Decide which discovery and evidence operations belong in Taskman itself, and define structured
   cross-system references before automating any Taskman/`br` linkage.
