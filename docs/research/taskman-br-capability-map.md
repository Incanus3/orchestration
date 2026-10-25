# Taskman and `br` capability map

**Reviewed:** 2026-09-30
**Scope:** Taskman checkout at `~/Projects/elixir/taskman`, its source-bundled skill and CLI,
and its checkout-local and installed 0.2.0 executables; `br` 0.7.0 reference inventory with
installed 0.7.3 help spot checks. This is an interface
inventory and gap assessment, not a decision to adopt Taskman for repository task tracking.

## Evidence and limits

- The detailed `br` inventory and disposable behavior checks below were performed with 0.7.0
  on 2026-09-26. Installed `br` is now **0.7.3**, build commit
  `f925146daad10bbd3ac7ccec02e07f3fd318bdb5`, with `self_update` and no MCP feature in its
  reported build features. `comments`, `dep`, `ready`, `update`, `delete`, `audit log`, and `search`
  help were spot-checked on 2026-09-30;
  this refresh does not claim an exhaustive 0.7.3 inventory or repeat the earlier behavior tests.
  The [upstream repository](https://github.com/Dicklesworthstone/beads_rust) is the product source;
  local binaries establish version-specific observations.
- `lib/taskman/cli/registry.ex`, command handlers and response validation,
  `priv/taskman_cli_skill/SKILL.md`, the API router and controllers, and the product documentation
  establish the current source surface. The checkout's main base is
  `63b1b29725cd700f3a3250977f8c431b161c64ee`; main commit `e7a9e301` delivered blocking links
  and global search. An unrelated operations branch is applied. This assessment does not depend
  on it and makes no changes to Taskman source.
- On 2026-09-30, `mix do escript.build + escript.install --force` rebuilt the Git-ignored
  project-root `./taskman` and replaced the PATH installation. Both report **0.2.0**, are byte
  identical, and pass help checks for `tasks search`, `tasks blocking show`, `tasks blocks add`,
  `tasks blocks remove`, and the Done confirmation and override options in `tasks update`.
  Version 0.2.0 alone does not establish feature parity; the command checks verify the refreshed
  executable surface without contacting the backend.
- On 2026-09-30, the installed Taskman skill in the manual `always-on-m` collection was refreshed
  from `priv/taskman_cli_skill/SKILL.md`. Byte comparison verified the installed collection,
  `~/.agents/skills/taskman-cli/SKILL.md`, and `~/.codex/skills/always-on-m/taskman-cli/SKILL.md`
  all match the source bundle, including search, blocking, and Done confirmation guidance.
  `skillset doctor` passed. The installed skill and both local executables are current.
- No authenticated Taskman API request or mutation was performed in this refresh, and no product
  test suite was rerun. Source, API controllers, product contracts, and existing focused tests were
  inspected. `docs/specs/2026-09-27-task-blocking-relationships-design.md` and
  `docs/specs/2026-09-29-global-task-search-design.md` in the Taskman checkout record delivery
  verification limits; this map does not establish the deployed server's feature version.
- On 2026-09-26, the orchestration repository returned `SCHEMA_MISMATCH`: `br` 0.7.0 expected
  schema 19 and `.beads/beads.db` was schema 16. A reviewed
  `br doctor migrate-schema` plan was applied with attestation and SQLite integrity checks.
  The newer JSONL closure of `orch-fru` was imported into the database, matching
  [the recorded Orca experiment](../experiments/orca-manual-dispatch-retry-v1.md).
  Sync and doctor checks then reported healthy state. Scoped repairs refreshed the stale merge
  anchor and retired two aged July recovery backups. `br ready --json` still succeeds with
  0.7.3 on 2026-09-30; sync and doctor diagnostics were not rerun in this refresh.
- An isolated disposable `br` 0.7.0 workspace verified comment, notes, status-transition,
  close-reason, `show`, `audit log`, search, and JSONL export behavior on 2026-09-26. It did not
  touch the orchestration tracker.

## Current command surfaces

| Area | `br` reference | Taskman source CLI 0.2.0 |
| --- | --- | --- |
| Storage and scope | Repository-local SQLite under `.beads/`, with JSONL export/import/merge; no server required. | Server-backed PostgreSQL through `/api/v1`; ordinary CLI commands require a running backend and API key. Projects share one Taskman workspace. |
| Core records | Create, show, update, list, search, close, reopen, delete, and quick-capture issues; type, priority, status, assignee, owner, due/defer dates, estimate, acceptance criteria, prerequisites, notes, agent context, and external reference. | List/show/create/update Projects, including description, icon, and color; list/show/create/rename nested Lists; list/show/create/update/move Tasks. Tasks have title, description, six lifecycle states, five priorities, optional due date-time, Project/List location, and optional same-Project parent. No CLI deletion yet. |
| Relationships | Parent-child, blocking, related, and other dependency types; add/remove/list/tree/cycle checks and graph views; epics. | Same-Project parent-child hierarchy plus directed cross-Project Blocks / Blocked by links; show/add/remove commands and cycle validation. Done with unresolved direct blockers requires confirmation or an explicit override. List ownership remains separate; Relates to is deferred beyond MVP. |
| Discovery | `ready`, `blocked`, `stale`, `search`, `list`, `count`, `stats`, saved `query`, `scheduler`, and `coordination status`; rich status/priority/type/label/assignee/parent filters. | Global `tasks search` by ID/title with optional Project scope, all statuses, deterministic ordering, and a fixed 20-result cap. `tasks list` retains Project/List scope, descendant inclusion, status filters, and sorting. No description/comment search, advanced search filters, pagination, saved queries, or computed ready/blocked queue. |
| Execution evidence | Atomic `update --claim`; comments, issue events, audit interactions, actor/agent attribution, close reasons, gates, capacity exemptions, and coordination diagnostics. | Authenticated, append-only Task comments through UI, API, and source CLI; ordered thread in the Task Activity tab. Comments do not record Task field or status changes. Task lifecycle changes remain a human decision; no claim, assignee, Task-change history, gate results, or agent-session records through the CLI. |
| Automation contract | JSON/TOON machine output, `capabilities`, `schema`, `robot-docs`, typed exits, completion generation, diagnostics/repair, and explicit sync. | Readable default or one JSON `data` envelope on success; diagnostics and failed envelopes on stderr; group/leaf help, Bash/Fish completions, onboarding, bundled skill installer, and stable CLI exit categories. |
| Configuration and access | Local `.beads` discovery and policy/config files; `br` does not run Git operations. | `--api-url` / `TASKMAN_API_URL` / XDG config URL; `TASKMAN_API_KEY` / XDG config key; `config set-url`, non-echoing `set-key`, redacted `show`. Hosted access uses the authenticated API. |

Taskman source CLI's resource commands are `projects list/show/create/update`,
`lists list/show/create/rename`, and `tasks list/search/show/hierarchy/create/update/move` plus
`tasks blocking show`, `tasks blocks add/remove`, and `tasks comments list/add`.
`tasks show --include-comments` includes the thread; ordinary `show`
does not. `tasks create` and `update` handle parentage;
`tasks move` changes only the Project/List location. The CLI also has `config set-url/set-key/show`,
`completions bash/fish`, `agent onboarding`, and `agent skill install [--force]`. The bundled skill
requires exact IDs, inspection before mutation, `--include-descendants` for a whole-Project Task
inventory, and explicit authorization for lifecycle changes. Status 7 means authentication is
missing, rejected, or forbidden; statuses 2–6 distinguish invocation, API/domain, connection,
server/contract, and skill installation failures.

## Important Taskman gaps relative to `br`

These are capability gaps, not an instruction to copy every `br` feature. The accepted
[system boundary](../decisions/0002-system-of-record-boundaries.md) at the review date gave Taskman
high-level commitments and `br` repository task tracking. On 2026-09-30, the operator identified
Taskman as a candidate replacement for repository task tracking too, with multiple backends and
repository binding as the next prerequisite. This migration direction does not itself migrate
existing issues or revise lifecycle authority; those changes need a separate accepted contract.

| Priority for Taskman's intended role | Missing capability | Why it matters and relevant `br` reference |
| --- | --- | --- |
| High; operator migration prerequisite | Multiple configured hosts and repository host/Project binding | The CLI currently stores one `api_url`/`api_key` pair and has no repository configuration. Each repository needs a selected backend and optionally a default Project, with credentials resolved for that backend. Unlike `br`'s repository-local database, Taskman record IDs need the backend identity as context. Host selection, overrides, and worktree behavior require design. |
| High; decision pending | Dependency-aware discovery and graph inspection | Blocking links and Done warnings are delivered, but `blocking show` answers only one Task's direct links. Taskman still has no cross-Project ready/blocked view, dependency tree, graph view, or graph diagnostics command. `br ready`/`blocked` derive eligibility and `dep tree`/`cycles` expose graph structure; Taskman's human-controlled lifecycle and high-level scope may warrant a different view. |
| Later; beyond current MVP | Broader search, filters, and saved views | Global ID/title discovery is delivered. The fixed 20-result lookup cannot search descriptions or comments, filter by status/priority, page through matches, or save a query. `br search`, richer `list` filters, and saved `query` cover these needs. Taskman's current search is intentionally a navigation aid; further search scope needs a concrete use case. |
| Medium; remaining after comments | Task-change history, mutable notes, and structured evidence references | The new Activity tab holds comments, not an event log of field or lifecycle changes. Comments can carry discussion and free-text evidence, but there is no separate editable notes field or structured evidence reference. `br` has notes, transition comments, close reasons, and issue events; its event log also has the limitations below. Taskman's roadmap defers a generic event/activity abstraction until a concrete need justifies it. |
| High for integration | Qualified external references and agent-session links | A Task cannot structurally point to a `br` issue or Orca attempt/workspace through the current CLI/API. `br` has an `external_ref` field, while the proposed cross-system contract needs qualified identity and reconciliation rather than free-text IDs. Taskman's Agent Session integration is explicitly deferred. |
| Not a migration prerequisite | Project/List/Task deletion with impact previews and confirmation | Record deletion itself is not implemented in Taskman; only blocking links can be removed. The planned deletion feature includes recursive rules, child deletion or reparenting, comment and relationship cleanup, and confirmation. `br delete` creates a tombstone and retains history; Taskman's planned deletion is permanent. The operator accepts retaining completed or abandoned work as Done or Will Not Do for initial replacement use, so tombstone parity is unnecessary for migration. |
| Medium, if agents will pick up Taskman work | Assignment or claim and stale-ownership diagnostics | There is no Task assignee or atomic pickup contract. `br update --claim` and `coordination status` prevent two agents from silently treating one issue as theirs. This gap matters only after Taskman's separate agent integration design settles pickup and runtime boundaries. |
| Medium for automation | General conditional writes and self-describing machine contracts | Blocking graph writes are coordinated and Done confirmation guards the reviewed blocker set, but there is no general CLI equivalent of `br update --if-unchanged`, `br capabilities`, or `br schema`. Ordinary CLI field updates still lack a public conditional-write flag. Add these only where concurrent writers or external clients demonstrate the need. |

`br`-specific local sync, JSONL merge, scheduler, gate engine, labels, capacity exemptions, and
repository diagnostics are valuable in `br` but are not automatic Taskman requirements. Taskman
uses a server and owns different decisions. Where a similar need emerges, design against its own
domain and human gates.

Symmetric Relates to links are deferred beyond Taskman's MVP. `br dep` supports related edges, but
contextual links do not currently justify an MVP increment in Taskman. Reassess them after blocking
links are in use rather than treating their absence as a current delivery gap.

### Blocking links, Done confirmation, and global search delivered

- `taskman tasks blocking show --project <project-id> <task-id> --json` returns
  `data.blocks` and `data.blocked_by` arrays of linked Task summaries. The browser exposes both
  directions with add/remove controls and navigation across Projects.
- `taskman tasks blocks add --project <blocker-project-id> <blocker-id> --target <blocked-id>`
  adds a directed prerequisite; `tasks blocks remove` uses the same operands. The first Task is
  always the blocker, and `--project` identifies its Project. The target may belong to another
  Project. The API exposes `GET /api/v1/projects/:project_id/tasks/:task_id/blocking` and
  `POST`/`DELETE /api/v1/projects/:project_id/tasks/:task_id/blocks/:target_task_id`.
  Validation rejects self-links, duplicate edges, cycles, and an immediate parent blocking its
  child; parent changes validate the same direction rule. Links never change Task status.
- An unconfirmed Done write with unresolved direct blockers returns HTTP 409
  `unresolved_blockers` (CLI domain-failure exit 3) with linked Task details and leaves the Task
  unchanged. Done and Will Not Do blockers count as resolved. A human-authorized request can use
  `tasks update --project <project-id> <task-id> --status done --confirm-unresolved-blockers 12,15`.
  Confirmed IDs remain sufficient if the unresolved set shrinks; a newly unresolved blocker not
  included requires a fresh warning. `--force-done-with-unresolved-blockers` provides an explicit
  override for one Done request. These options are mutually exclusive and require `--status done`;
  the bundled skill requires separate human lifecycle authority and explicit authority for override.
- `taskman tasks search "42 publish" [--project <project-id>] --json` calls authenticated
  `GET /api/v1/tasks/search?q=...&project_id=...` (Project filter optional). Each whitespace-separated
  term must match a literal decimal-ID substring or a case-insensitive title substring. All
  Projects, List locations, and statuses are included by default, including Done and Will Not Do.
  An exact whole-query Task ID sorts first, then case-insensitive title, Project name, and Task ID.
  Results are capped at 20 without pagination. Blank/missing CLI queries exit 2; the API rejects
  blank queries. No-match queries succeed with an empty `data` array.
- Search returns summaries with `id`, `title`, `status`, `priority`, `project_id`, `project_name`,
  and `location` (`kind`, `list_id`, `path`). Readable output includes `ID`, `TITLE`, `STATUS`,
  `PRIORITY`, `PROJECT` (`ID: name`), and `LOCATION`. Use returned IDs in
  `tasks show --project <project-id> <task-id>` for full details. Search does not match descriptions
  or comments and offers no status, priority, List, sort, or page options. The navbar, blocking
  picker, and parent picker share the matching predicate while retaining their own scope and
  blank-query behavior.

### Comments delivered; activity and notes reference

- Taskman source CLI supports `tasks comments add --project <project-id> <task-id> --text <text> [--author-name <name>] --json`,
  `tasks comments list --project <project-id> <task-id> --json`,
  and `tasks show --project <project-id> <task-id> --include-comments --json`. The authenticated
  API exposes `GET`/`POST /api/v1/projects/:project_id/tasks/:task_id/comments`; Task show includes
  comments only with `?include_comments=true`. A comment response has `id`, `task_id`, `author`
  (`display_name`, `login`), `text`, and `created_at`. The API key selects the posting account;
  the optional name is a display label, not an identity override.
- Taskman comments are append-only plain text, ordered by creation time then ID. They can be added
  to Tasks in any status. The current slice has no comment edit/delete, search, pagination, Task
  field-change history, or automatic lifecycle approval. The UI Activity tab currently displays the
  comment thread and composer; posting advances Task `updated_at` without changing `lock_version`
  or status. These are implemented source and product contracts; the project-root and installed
  executables have been rebuilt and their command surfaces verified, as described in Evidence and limits.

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

1. Design multiple configured hosts and a repository binding before replacing `br` in repositories.
   The operator requires linked worktrees to inherit the same binding by default; a gitignored
   root file alone cannot provide that. The operator accepted host plus Project ID in Git's common
   metadata directory, discovered with `git rev-parse --git-common-dir`. The binding is local to
   one clone and shared across its linked worktrees. Independent clones remain independently
   configurable: users of the same Git repository may choose different Taskman instances and
   Projects. Automatic Git URL association and Git URL API selectors are excluded from this
   increment. A persisted per-worktree override was suggested but is not a required capability;
   its inclusion remains open alongside explicit command overrides and configuration migration.
   Keep credentials in protected user configuration and resolve them with the selected endpoint;
   unknown hosts and incompatible host/Project overrides must not silently fall back.
2. Verify connection, identity, and an authenticated read against the intended backend before
   operational CLI use, without exposing the key. Local executables and the skill are refreshed.
3. Assess whether dependency-aware discovery or graph inspection is useful after initial migration
   use. Status filtering already works in `tasks list`: repeat `--status` for a union of states,
   omit it for all states, and add `--include-descendants` for a whole-Project inventory. CLI help,
   query encoding, API parsing, and database filtering were inspected on 2026-09-30.
   The product roadmap still names record deletion next, but the operator's migration priority
   is repository backend binding; Done and Will Not Do suffice for retained task records.
   Relates to stays beyond MVP.
4. Before adopting Taskman for repository task tracking, update the accepted authority and agent lifecycle contract
   for that use, and decide how existing `br` issues and qualified references will be handled.
