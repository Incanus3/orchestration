# Taskman

## Role and authority

Taskman is a server-backed system of record for Projects, nested Lists, Tasks, relationships,
and progress and verification evidence. It tracks repository work in registered clones; unbound repositories retain
their existing tracker. Orca owns workspaces and agent runtime. Durable knowledge belongs in its
canonical documentation rather than only in task records or comments.

[Decision 0002](../decisions/0002-system-of-record-boundaries.md) defines the system boundaries;
[decision 0009](../decisions/0009-registered-repository-task-tracking.md) defines registered-repository
routing and bounded agent authority. Project-specific registrations, migration inventories, task
mappings, verification checkpoints and rollout state belong in the relevant workstream handoff,
not this system profile.

## Supported interface

The authenticated `/api/v1` and local `taskman` CLI are the supported agent interfaces. Inspect
`taskman --help`, the relevant command help and the bundled `taskman-cli` skill for installed-version
behavior. A version number alone does not establish feature parity. Ordinary resource commands
require a running backend and API key; onboarding, completions and local context/recovery commands
work offline. Do not substitute application database edits or browser automation for supported
resource commands.

The CLI supports Project list/show/create/update, nested List list/show/create/rename, and Task
list/search/show/create/update/move/hierarchy. Tasks have descriptions, priority, optional local due
date-time, lifecycle state, Project/List location and optional same-Project parentage. Task moves are within the owning Project; the CLI does not transfer Tasks across
Projects or hosts. Comments are
append-only discussion/evidence. Parentage and List organization are independent.

Directed blocking relationships can be inspected, added and removed, including across Projects on
the selected host. Validation rejects invalid directions and cycles. A Done request with unresolved
direct blockers requires confirmation of the reviewed blocker set or an explicitly authorized
case-specific override; rejection leaves the Task unchanged. Done and Will Not Do blockers are
resolved. Comments and relationship changes do not implicitly change lifecycle state.

The [capability map](../research/taskman-br-capability-map.md) preserves dated interface comparisons
with Beads. Refresh command help and relevant source before relying on capabilities absent from
that historical inventory. The current CLI has no Project/List/Task deletion commands, Agent Session
commands, computed ready queue or atomic claim.

## Hosts, credentials and repository context

Configuration lives at `${XDG_CONFIG_HOME:-$HOME/.config}/taskman/config.json`. Register named
hosts with `config hosts add NAME --url URL`; enter keys through the non-echoing
`config hosts set-key NAME` prompt. Registration saves no key and selects no default. Use HTTPS
for hosted servers. Never put credentials in command arguments, URLs, reports or tracked files.

Host selection is explicit `--host`, clone binding, nonempty `TASKMAN_HOST`, then configured
default. Unknown selected hosts refuse locally. Secret injection requires both `TASKMAN_API_KEY`
and matching `TASKMAN_API_KEY_HOST`; incomplete/mismatched pairs refuse rather than falling back.
`config show` reports effective context without exposing credentials; hosts list/show describe
stored credential presence only.

Inspect the Project before `repo bind --host NAME --project ID`. Bind validates authenticated
Project access before saving host name and Project ID under Git's common metadata. Linked Git
worktrees share this clone-local binding; independent clones configure themselves separately.
Credentials remain in protected user configuration. Repository registration requires a Git working
tree; non-Git folders and non-colocated Jujutsu workspaces do not gain bindings automatically.

`repo show` is offline and establishes stored context/host registration, not server identity or
Project existence. A valid binding selects Taskman for task tracking. A failed lookup, malformed or
dangling binding, authentication failure or unavailable server is not an unbound result: stop
affected tracking operations and never fall back to a second writable queue. Do not unbind or
switch hosts merely to bypass failure. Migrated Beads stores remain read-only historical archives.

Bound scoped commands inherit the Project when neither selector is supplied. Overriding bound
context requires a complete `--host`/`--project` pair, even when values match; that pair also bypasses
binding discovery for deliberate recovery. Unbound contexts require an explicit Project for scoped
commands. A default host alone neither registers a repository nor supplies a default Project.

Host management and `repo show/unbind` are offline. Removing a host clears its default but leaves
clone references intact. Changing a host URL asserts continuity of the same logical backend and
retains its key; a different backend needs a different host and explicit rebinding. Malformed
binding recovery is deliberate offline unbind followed by authenticated bind, not automatic fallback.

Legacy URL/key configuration is read as a virtual default host without writes. The first successful
configuration mutation upgrades it to version 2, which old binaries cannot read; update binaries
before mutating configuration. There is no automatic downgrade. Raw `--api-url`/`TASKMAN_API_URL`
targeting and unqualified config set-url/set-key belong to the old interface.

## Discovery, identity and evidence

Use `--json` for automation and parse stdout only on status 0. Success is one `data` envelope;
diagnostics and failed envelopes go to stderr. Exit categories are 2 invocation/configuration,
3 API/domain, 4 connection, 5 server/contract, 6 skill installation and 7 authentication/forbidden.

Use `tasks list --include-descendants --json` for the whole bound Project. Default queries cover
only direct locations. Repeat `--status` for a union; omit it for all states. Use `--sort` and
`--direction` together; Location sorting requires descendants. Pending eligibility requires
inspection of `tasks blocking show` and no unresolved direct blockers. Discovery is not assignment,
and In Progress does not establish exclusive ownership.

Search matches ID/title terms, inherits the bound Project and caps navigation results at 20.
Use `--all-projects` for a host-wide search; unbound search is global unless filtered. It does not
search descriptions/comments or provide advanced filters/pagination. Inspect full Task details
before mutation; never identify records by title or bare decimal ID across contexts.

Qualify Task identity by host, Project and Task ID. A public handoff may intentionally use a Task
ID relative to the registered Project plus an exact repository-qualified source marker. Resolve
host/Project from the valid binding, inspect that exact Task and require the preserved marker to
match before accepting the reference. Reject collisions or missing markers without guessing a
new context. Cross-Project references stay explicitly qualified.

Read the Task, its thread and blockers before writing evidence. Use comments list/add and
show --include-comments; verify the returned comment and thread. The API key selects the posting
account; `--author-name` is only a truthful display label. The Activity thread is not a history of
Task edits. Evidence does not confer terminal acceptance or external-action authority.

## Task-update authority and limits

Explicit assignment to a nonterminal Task authorizes bounded updates within its agreed scope,
evidence comments and explicit In Progress/In Review transitions after inspection. Done,
Will Not Do, terminal reopening, blocker overrides, deletion and material scope/priority changes
retain explicit operator decisions. Registration, runtime activity and passed checks grant no
completion authority. Broader commitments and unassigned work need their own authorization.

Keep transient coordination and runtime state outside Taskman. Coordinate ownership before
parallel pickup; do not simulate an atomic claim with status changes. Imported source state and
comments must be labeled as historical evidence rather than fresh acceptance. Cross-system imports
need explicit source/target authority and qualified references; automatic completion propagation
or two-way synchronization requires its own accepted contract.

## Open integration questions

- Whether real use justifies dependency-aware discovery, graph inspection or broader search.
- Which assignment, claim and activity-history capabilities are warranted by observed coordination
  failures; current comments and lifecycle states do not provide them.
- How structured external references and agent-session links should reconcile identity without
  copying mutable state or automatically accepting work; the
  [cross-system linkage proposal](../research/cross-system-linkage-metadata.md) remains provisional.
- Agent Session integration requires a separate design; do not infer provider/runtime features
  from the current repository context or CLI task interface.
