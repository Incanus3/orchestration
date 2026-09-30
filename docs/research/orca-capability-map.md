# Orca capability map

**Status:** Reviewed, read-only remap
**Reviewed:** 2026-09-27
**Installed build:** Orca 1.4.215 on Linux (`orca-ide`)
**Discovery schema:** version 1, 239 leaf commands

## Purpose and evidence boundary

This map focuses on Orca capabilities accessible to agents through management interfaces. The
command inventory covers the installed CLI and the runtime model needed to operate it safely.
The separate management-surface survey below distinguishes additional interfaces and their
evidence limits. The complete command appendix is generated from `orca-ide agent-context --json`
for the build above.
It is a dated inventory, not a promise that a later build has the same flags or behavior.

For a new session, resolve the Orca executable using the installed `orca-cli` skill, then consult
its `agent-context` schema and build-matched `skills get` guides. On Linux outside an Orca-managed
terminal, that executable is `orca-ide`; bare `orca` can resolve to the GNOME screen reader. Root
help is an orientation surface rather than the exhaustive contract.

Evidence used for this remap, in order:

1. Read-only `orca-ide status --json`: local runtime ready, app version 1.4.215.
2. `orca-ide agent-context --json`: 239 distinct leaf commands, 238 parsed and one passthrough
   (`claude-teams`); command paths, usage, flags, and notes.
3. Build-matched `orca-ide skills get orca-cli` and `orca-ide skills get orchestration`; parsed
   `--help` spot checks for `worker-start`, `search`, and `host list`.
4. Current [CLI reference](https://www.onorca.dev/docs/cli/reference),
   [orchestration](https://www.onorca.dev/docs/cli/orchestration),
   [remote servers](https://www.onorca.dev/docs/remote-servers), and
   [skills registry](https://www.onorca.dev/docs/cli/skills) documentation.
5. Prior controlled experiments, explicitly marked by their tested build below.

No worktree, worker, pairing, automation, artifact, or other runtime object was created or changed
for this remap. Command existence and documented semantics were checked; new mutation behavior was
not experimentally replayed on 1.4.215. Do not infer that old defects are fixed merely because the
CLI contract changed.

## Management surfaces beyond the CLI

**Surveyed:** 2026-10-01. Installed read-only discovery reported Orca **1.4.217**, ready,
with 239 CLI leaves and no plugin command paths. This survey does not refresh the 1.4.215
command appendix or validate its mutation semantics on the newer build. Upstream source was
inspected at commit
[`197ea3a`](https://github.com/stablyai/orca/tree/197ea3a3b3dcf758d103ef161c4960fe6958daf4),
which is separate evidence, not proof of installed feature availability.

| Surface | Agent-manageable capability | Support and evidence boundary |
| --- | --- | --- |
| Runtime RPC | Direct runtime calls over local Unix sockets / Windows named pipes, or remote WebSockets. | Internal transport shared by Orca clients and the CLI; not a separately documented general-purpose SDK or REST API. |
| Plugin Host API and worker API | Read focused workspace context; send text to an explicit terminal; show notifications; use plugin-private storage, secrets, and settings; subscribe to events; register plugin commands. | Public facade in upstream source, explicitly experimental and capability-gated. Requires an installed plugin and operator consent; installed 1.4.217 availability was not tested. |
| Declarative configuration and lifecycle scripts | Author `orca.yaml` environment recipes and their create, suspend, resume, and destroy scripts. | Documented file-based integration, consumed by Orca; does not replace runtime commands. |
| MCP | Connect compatible agents to external MCP tools. | No first-party MCP server for managing Orca was identified in the reviewed docs, source inventory, or installed CLI discovery. |
| General-purpose SDK / REST management API | No separate supported surface identified. | Negative finding limited to this survey; the plugin worker API and internal RPC client are distinct from a general external SDK. |

### Runtime RPC: broader access, internal contract

The [CLI transport](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/src/cli/runtime/transport.ts)
sends newline-delimited JSON requests containing `id`, `authToken`, `method`, and `params` to a
local socket or pipe. Orchestration calls carry additional contract and capability fields.
[Request admission](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/src/main/runtime/runtime-rpc/runtime-rpc-request-admission.ts)
checks authentication before dispatch. Remote clients use
[WebSocket transport](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/src/main/runtime/rpc/ws-transport.ts)
with paired-device authentication. The
[remote wire compatibility contract](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/docs/reference/remote-wire-compatibility.md)
requires capability negotiation for version-dependent behavior.

RPC includes methods without a discovered CLI wrapper. For example, upstream
[plugin RPC methods](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/src/main/runtime/rpc/methods/plugins.ts)
include `plugins.list`, `plugins.consent`, `plugins.setEnabled`, and `plugins.invokeCommand`.
Their existence does not establish a stable external API. Prefer the CLI for existing workflows;
evaluate direct RPC only for a concrete capability gap, against the target build and its access
contract. This survey made no direct RPC requests or permission changes.

### Plugin API: a narrow extension surface

The [Host API table](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/src/shared/plugins/plugin-host-api.ts)
defines 13 methods with parameter/result schemas, capability requirements, mutation metadata,
and resource scopes. It explicitly separates this public facade from the raw internal RPC registry.
Workspace access is focused-worktree context; settings, storage, and secrets are plugin-private.
Terminal input requires an explicit terminal ID. This is not broad workspace provisioning or
orchestration control.

The [sample worker](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/examples/plugins/hello-orca/main.mjs)
receives `orca.commands.register`, `orca.events.on`, and `orca.host.call` inside a separate Node
process. The [event contracts](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/src/shared/plugins/plugin-events.ts)
cover `worktree.created`, `worktree.removed`, and `agent.status.changed`. This makes plugins
relevant to event-driven integrations, subject to an explicit availability and consent check
before adoption. No plugin was installed or exercised during this survey.

### Configuration, MCP, and SDK boundaries

The [environment recipe guide](https://github.com/stablyai/orca/blob/197ea3a3b3dcf758d103ef161c4960fe6958daf4/skill-guides/orca-per-workspace-env.md)
documents `environmentRecipes` in `orca.yaml` and lifecycle scripts. Recipes are read from the
primary checkout for the workspace picker; the recipe doctor can inspect a branch. This is a
supported authoring surface for agents, with provisioning subject to operator authorization.

The official [skills and MCP documentation](https://www.onorca.dev/docs/cli/skills) describes
external MCP servers supplying tools to compatible agents. It does not document an Orca
management MCP server. The inspected source tree and package manifest likewise did not identify
a standalone general-purpose Orca client SDK. Neither negative finding proves that no third-party
wrapper exists.

Verification consisted of installed `status` and `agent-context` discovery, primary documentation,
and inspection of the pinned source files above. No remote pairing, plugin activation, provisioning,
or runtime mutation was performed. Recheck installed plugin support when a concrete integration
needs it; retain the CLI as the default management surface in the meantime.

## Main changes since the 1.4.150 map

- The schema grew from 206 to 239 leaves: 36 new paths and three removed paths. `orchestration run`,
  `orchestration run-stop`, and `terminal stop` are absent. The two `coordinator-*` paths in the new
  schema are retired no-op recovery commands, not replacements for `run`.
- A Run is now a durable namespace and coordinator inbox. `run-create` and `run-use` bind it;
  `worker-start` composes Task creation or selection, placement, agent launch, and Dispatch ownership.
  A Run does not autonomously schedule workers.
- Supervised workers may use a terminal or another supported agent execution mode. Use
  `worker-show`, `worker-read`, `worker-stop`, and Dispatch IDs across both. Do not assume every
  worker handle is accepted by `terminal` commands.
- Federation can place a worker on a connected Orca server with `worker-start --on`. Subsequent
  lifecycle calls route by Dispatch ID. `host list` distinguishes local, SSH, and paired-server
  selectors; `--environment` selects a paired runtime, while `--host ssh:<id>` selects an SSH
  execution target within a runtime.
- `orchestration check` now delivers a Run's oldest unacknowledged FIFO batch and replays it until
  `--ack`; a consuming coordinator must process every message before acknowledgment. `--peek` and
  `--all` remain non-consuming.
- `terminal send --text ... --enter` can report input acceptance separately from observed turn
  start. `--wait-submit` observes the same prompt without resending; `--retry-request` is for an
  ambiguous transport result. `terminal read --screen` shows the rendered TUI frame, unlike the
  accumulated stream.
- New surfaces include host-local managed accounts, full-text agent-session search, public artifact
  publishing, install/update/share of skills, browser identity, and profile-state recovery.
- `worktree create/set` still expose only a numeric generic issue link and a dedicated Linear issue
  link. `run-create` and `task-create` have no generic qualified external-reference flag for
  Taskman or string `br` IDs. This finding covers CLI flags, not Orca's internal schema or UI.

## Capability taxonomy

Counts below partition all 239 schema leaves exactly. A command may have multiple operational
side effects even though it appears in one row.

| Capability | Leaves | Read and discovery examples | Material actions or cautions |
| --- | ---: | --- | --- |
| Runtime and discovery | 7 | `status`, `agent-context`, diagnostics | `open`, `serve`, captures |
| Hosts, environments, projects, repos, worktrees, VM | 26 | `host list`, `environment list`, `project setups`, `worktree ps` | pairing, setup/clone, worktree create/remove, recipe provisioning |
| Accounts, terminals, agent hooks, search, profile recovery | 20 | `account list`, `terminal list/read`, `search --index-status`, `profile state exports` | login, terminal input/close, hook changes, rollback |
| Files and editor | 3 | no pure read | opening edit/diff tabs changes UI state |
| Structured orchestration | 30 | Run/task/worker inspection, `check --peek` | Run/task/worker lifecycle, mail, gate and reset operations |
| Scheduled automations | 7 | list/show/runs | create/edit/remove/run |
| Artifacts and skills | 11 | artifact list, skill guide/list/installed | publish/update/delete links, install/update/share skills |
| Embedded browser and client URL | 78 | tab/snapshot/get/is/console/network reads | navigation, input, JS, identity, profiles, capture and download |
| Desktop computer use | 14 | capabilities, app/window lists, app snapshot | UI input, permissions |
| Mobile emulator | 16 | list/devices/AX/logcat | attach, input, app install/launch, permissions, shutdown, passthrough |
| Linear integration | 27 | issue/list/search/team/project reads | issue, comment, relation and field writes |

## Runtime and identity model

```text
local Orca runtime or paired Orca server
├── projects and host setups
├── repos → worktrees or folder workspaces → tabs, files, browser, terminals
├── agent sessions (terminal-backed or supported structured execution)
├── automations and indexed session history
└── orchestration Runs
    ├── coordinator inbox → FIFO Deliveries
    ├── Tasks and decision gates
    └── Dispatches → workers on local, SSH, or connected Orca hosts
```

Orca owns live workspace and execution state. A project, repo, worktree, terminal, Run, Task,
Dispatch, and message are different identities; do not substitute one ID for another.

| Identity | Contract |
| --- | --- |
| Paired environment | Saved client connection to another full Orca runtime, selected by `--environment` or a pairing code. Its server owns projects, worktrees, terminals, agents, and credentials. |
| SSH host | Execution target registered inside an Orca runtime, selected by `--host ssh:<id>` where supported. It is not a paired Orca server. |
| Worktree | Durable Orca workspace address; copy the full `<repo-id>::<path>` ID or use an explicit server-side selector. Local `current` may not exist on a remote host. |
| Terminal handle | Live pane route. After restart or `terminal_handle_stale`, re-list the exact worktree and use the refreshed route, even if its opaque text is unchanged. |
| Agent session | Agent execution in a workspace. A direct TUI session can live in a terminal; a supervised worker is addressed by Dispatch even when no terminal is available. |
| Browser page/ref | Page IDs route tabs; element refs are snapshot-local and must be refreshed after navigation or DOM changes. |
| Run / Task / Dispatch | Run is the durable namespace and inbox; Task is work and dependencies; Dispatch is one attempt and its lifecycle authority. Worker completion and heartbeat require active Task and Dispatch IDs. |
| Delivery | A batch of inbox messages replayed until acknowledged; process the entire batch before `check --ack`. |

A Remote Orca Server is a full runtime on another computer, reachable over a private route such as
Tailscale. A pairing URL is a bearer credential and the server issues revocable client grants.
Removing a saved client environment is separate from revoking its server-side grant. The desktop
app can advertise a server; `orca serve --pairing-address <reachable-address>` is the headless
alternative. Keep CLI/provider logins on the execution host. See the
[remote-server guide](https://www.onorca.dev/docs/remote-servers).

`host list --json` reports which selector to use for local, SSH, and saved paired servers. Local
pairing-store queries such as `environment list` and `host list` reject `--environment` and
`--pairing-code` rather than silently mixing two machines' inventories. `account list/add` are
host-local too; run them on the host that owns those managed credentials.

## Agent and terminal lifecycle

| Goal | Direct session or full handoff | Supervised work |
| --- | --- | --- |
| Existing checkout | `terminal create --worktree <selector> --command <agent>` | `run-create`, then `worker-start --spec <text> --worktree current --agent <id>` |
| New checkout | `worktree create --name <name> --agent <id> --prompt <text>` | `worker-start --task <id> --worktree new-child|new-top-level --name <name> --agent <id>` |
| Target and inspect | Worktree selector and terminal handle; `terminal list/show/read` | Run, Task and Dispatch IDs; `worker-show/read/list` |
| Input and completion | `terminal send`; observe submission stage and final response | injected worker contract, `worker_done --outcome`, active IDs, accepted settlement |
| Stop or cleanup | `terminal close` one pane/tab or `--worktree ... --all` | `worker-stop` fences and stops the exact supervised agent; `worker-release` archives output and closes an eligible settled owned terminal |

A fresh session and a fresh checkout are separate decisions. `worktree create --agent` launches the
agent in the first terminal. `terminal create` starts another process in an existing checkout.
`worktree create --no-parent` changes Orca lineage, not the Git base. For a full handoff, deliver
the task and stop monitoring; do not create coordinator-owned Run or Task state.

For direct prompts, `accepted: true` proves Orca took input, not that the agent began its turn.
Check the receipt's `turn_started` stage when available. `--wait-submit` only observes the already
accepted prompt. If the result is ambiguous, use its exact `--retry-request` ID rather than
resending a new prompt. `terminal read --screen` is the rendered frame; stream reads can contain
stacked TUI redraw fragments. Use cursor reads for incremental stream history, not with `--screen`.
`terminal wait --for tui-idle` is an instantaneous condition, not task-completion authority.

`terminal close --worktree <selector> --all` stops all terminals and removes that workspace's tab,
layout, and resume state; use workspace Sleep when sessions should resume. The old `terminal stop`
path is absent from this schema. `terminal list` omits visual layouts by default; request
`--include-visual-layouts` only when topology matters.

## Supervised orchestration

A normal supervised flow is: bind a Run with `run-create` or `run-use`; start a worker with
`worker-start --spec` or create a Task first and pass `--task`; read the coordinator's Delivery with
`check --wait`; validate each `worker_done` against the active Dispatch and its explicit
`--outcome succeeded|failed`; decide terminal reuse, retention, or release; then acknowledge the
whole Delivery. `worker-start --model` and `--effort` are launch-time overrides for supported agents;
`--effort` requires `--model` and neither applies to `--terminal` reuse.

`worker-start --on <saved-environment>` selects the worker server while the Run stays on the
coordinator runtime. Remote `current` and `new-child` placement are invalid; use an exact remote
workspace selector or `new-top-level`. After launch, address the worker by Dispatch ID. Contact
loss is not proof of process exit. `worker-read --source auto` uses an exact transcript when
available and otherwise labels terminal output; its cursor is tied to the selected source.
`worker-stop` fences an attempt and stops only its supervised agent when that action is provable.
`worker-abandon` fences authority without claiming the process stopped. `worker-release` normally
applies after accepted settlement and preserves inspectable output. A `worker-start` failure before
agent readiness can also leave a coordinator-owned terminal marked `reclaimable`; follow the failed
start receipt or `worker-list` and release that exact Dispatch. Do not substitute broad terminal
closure for an uncertain release.

`check` is a FIFO Delivery protocol. `--types` wakes a waiting check but does not filter the
returned Delivery; process every row before `--ack`. `--peek` and `--all` are non-consuming.
A timeout or absent worker row is an observation gap, not a failure verdict. `request-show` checks
whether one mutation request already took effect after a lost response; `absent` is not proof that
nothing happened. Retry only with the exact recorded request ID and recovery guidance.

The low-level `dispatch --inject` path adopts a caller-created process and remains unsupervised; use
it for topology `worker-start` cannot express. `orchestration run`, `run-stop`, and the retired
`coordinator-*` commands do not provide a coordinator loop. For exact current procedures, load
`orca-ide skills get orchestration` and its conditional references.

## Other new or expanded surfaces

- `search` queries full-text agent-session history on one chosen Orca host, with conversation/all
  scope, filters, and cursor paging. Check `search --index-status` first: a human controls indexing
  in Settings. There is no all-host search; paired servers withhold source paths and resume commands.
  The [public CLI reference](https://www.onorca.dev/docs/cli/reference) suggests results can span
  connected computers, but the installed command notes explicitly limit one query to one selected
  host. Follow the installed contract.
- `artifacts share/update/list/unshare/delete` publishes HTML or Markdown through the signed-in Orca
  account. Public links are viewable by anyone with the URL. Publishing is off by default and only a
  human can enable it in Settings; `list`, `unshare`, and `delete` remain available for audit and
  revocation. Do not treat a denied `artifact_sharing_disabled` as a retryable network failure.
- `skills install/update` run local non-interactive community-skills commands; `skills get/list`
  return build-matched guidance without a runtime. `skills share` publishes explicitly selected
  installed skills behind an unlisted link and has a separate default-off human permission gate.
- `browser identity get/set` controls the identity used by browser pages on a host. It is separate
  from worktree-scoped browser tab profiles. `open-url` opens a URL on the paired client hosting
  the terminal and changes UI state.
- `profile state exports` inventories retained recovery artifacts. `profile state rollback` is an
  offline replacement of profile authority; Orca must be stopped, and selected state is not merged
  with the other copy. Treat it as a recovery operation, not a read-only inspection.

## Output, discovery, and safety boundaries

Most runtime RPCs return `{id, ok, result, _meta}`. Failed RPCs carry `error.code` and a nonzero
exit. Local discovery (`agent-context`, `skills list/get`) returns direct JSON instead. Branch on
structured fields, not human message text. `orchestration check --wait` keeps stdout for the
result and emits liveness lines on stderr.

The safe read surface includes `status`, `agent-context`, build-matched skill guides, local host and
environment inventory, project/repo/worktree inspection, terminal/worker inspection, Run/Task/Dispatch
reads, `check --peek|--all`, automation list/show/runs, artifact list, skill installed/list, browser
snapshot/read operations, and `search --index-status`. Read flags matter: default `check` returns a
replayable Delivery rather than a pure read; it enters the Delivery replay protocol.
`wait --fn` can execute page JavaScript, and screenshots/downloads/diagnostics create artifacts.
`claude-teams` is passthrough: never probe it with `--help`; inspect schema `usage` and `notes`.

Require operator intent before deletion, reset or recovery rollback, pairing, account login, agent
or automation execution, external writes, browser actions with real-world effects, public artifact
or skill publishing, and arbitrary passthrough execution. The CLI can expose capabilities without
having authority to exercise them.

## Historical experiment evidence and remaining gaps

The [agent-handle recovery experiment](../experiments/orca-agent-handle-recovery-v1.md) tested
agent-first and same-worktree handle recovery on an earlier build. The
[orchestration restart experiment](../experiments/orca-orchestration-restart-retry-v1.md) tested
persistence of messages, tasks, gates, and dispatches on 1.4.152. The
[automation semantics experiment](../experiments/orca-automation-semantics-v1.md) tested manual run
and precheck behavior on 1.4.162. These results remain dated evidence, not retests of 1.4.215.

The [manual dispatch retry experiment](../experiments/orca-manual-dispatch-retry-v1.md) found an
unsafe hidden active context on installed 1.4.163 and validated a local source patch. This remap
did not replay that mutating scenario on 1.4.215. Keep the conservative rule against manually
retrying an active Dispatch via `task-update --status ready` until an isolated current-build test
proves the packaged runtime's behavior. The new worker lifecycle offers explicit retry and stop
operations, but its failure paths were not exercised here.

The [CLI discovery conformance experiment](../experiments/orca-cli-discovery-conformance-v1.md)
proves parsed-help behavior for the older 1.4.151 development build. This remap confirmed 238 parsed
and one passthrough command in the installed schema and spot-checked three parsed help pages. It
did not execute all 238 help pages or any mutating commands. Remote federation, account login,
publishing, profile rollback, and search indexing were inventoried from contracts and docs rather
than exercised in a controlled fixture.

## Complete installed command map

The following lines are generated from the installed 1.4.215 `agent-context` schema. Each syntax is
an installed CLI declaration, not a live mutation test. Commands with `argumentMode: passthrough`
require special caution.

### `account`
- `orca account add` — Add a managed Claude or Codex account by signing in on this Orca host. Syntax: ``orca account add [--agent claude|codex] [--json]``.
- `orca account list` — List managed Claude and Codex accounts on this Orca host. Syntax: ``orca account list [--json]``.

### `agent`
- `orca agent hooks off` — Disable Orca-managed agent status hooks and remove local hook entries. Syntax: ``orca agent hooks off [--json]``.
- `orca agent hooks on` — Enable Orca-managed agent status hooks. Syntax: ``orca agent hooks on [--json]``.
- `orca agent hooks prepare-codex` — Repair Orca-managed Codex hook trust before a shell launch. Syntax: ``orca agent hooks prepare-codex``.
- `orca agent hooks status` — Show whether Orca-managed agent status hooks are enabled. Syntax: ``orca agent hooks status [--json]``.

### `agent-context`
- `orca agent-context` — Print the machine-readable command schema for agents. Syntax: ``orca agent-context [--json]``.

### `artifacts`
- `orca artifacts delete` — Delete an artifact owned by the signed-in Orca account. Syntax: ``orca artifacts delete <id> [--api-url <url>] [--json]``.
- `orca artifacts list` — List artifacts owned by the signed-in Orca account. Syntax: ``orca artifacts list [--cursor <cursor>] [--api-url <url>] [--json]``.
- `orca artifacts share` — Share an HTML or Markdown file with your Orca account. Syntax: ``orca artifacts share <file> [--api-url <url>] [--json]``.
- `orca artifacts unshare` — Delete the artifact associated with a previously shared file. Syntax: ``orca artifacts unshare <file> [--api-url <url>] [--json]``.
- `orca artifacts update` — Update a file previously shared from this Orca profile. Syntax: ``orca artifacts update <file> [--api-url <url>] [--json]``.

### `automations`
- `orca automations create` — Create a scheduled Orca automation. Syntax: ``orca automations create --name <name> --trigger <preset|cron|rrule> --prompt <text> --provider <agent> [--precheck <command>] [--repo <selector>|--workspace <selector>|--project <id> [--host <id>]|--project-host-setup <id>] [--json]``.
- `orca automations edit` — Edit an Orca automation. Syntax: ``orca automations edit <id> [--name <name>] [--trigger <preset|cron|rrule>] [--json]``.
- `orca automations list` — List scheduled Orca automations. Syntax: ``orca automations list [--json]``.
- `orca automations remove` — Remove an Orca automation and its run history. Syntax: ``orca automations remove <id> [--json]``.
- `orca automations run` — Run an Orca automation now. Syntax: ``orca automations run <id> [--json]``.
- `orca automations runs` — List automation run history. Syntax: ``orca automations runs [--id <automation-id>] [--json]``.
- `orca automations show` — Show one Orca automation. Syntax: ``orca automations show <id> [--json]``.

### `back`
- `orca back` — Navigate back in browser history. Syntax: ``orca back [--worktree <selector>] [--json]``.

### `browser`
- `orca browser identity get` — Show the browser identity configured on this Orca host. Syntax: ``orca browser identity get [--json]``.
- `orca browser identity set` — Choose the browser identity for every page on this Orca host. Syntax: ``orca browser identity set --mode <clean|native> [--reset] [--json]``.

### `capture`
- `orca capture start` — Start capturing console and network events. Syntax: ``orca capture start [--worktree <selector>] [--json]``.
- `orca capture stop` — Stop capturing console and network events. Syntax: ``orca capture stop [--worktree <selector>] [--json]``.

### `check`
- `orca check` — Check a checkbox/radio by ref. Syntax: ``orca check --element <ref> [--worktree <selector>] [--json]``.

### `claude-teams`
- `orca claude-teams` — Start Claude Code Agent Teams in the current Orca terminal. Syntax: ``orca claude-teams [claude args...]``.

### `clear`
- `orca clear` — Clear an input element by ref. Syntax: ``orca clear --element <ref> [--worktree <selector>] [--json]``.

### `click`
- `orca click` — Click a browser element by ref. Syntax: ``orca click --element <ref> [--worktree <selector>] [--json]``.

### `clipboard`
- `orca clipboard read` — Read clipboard contents. Syntax: ``orca clipboard read [--worktree <selector>] [--json]``.
- `orca clipboard write` — Write text to clipboard. Syntax: ``orca clipboard write --text <text> [--worktree <selector>] [--json]``.

### `computer`
- `orca computer capabilities` — Show computer-use provider capabilities. Syntax: ``orca computer capabilities [--json]``.
- `orca computer click` — Click an app element or window coordinate, optionally with modifiers. Syntax: ``orca computer click --app <app> (--element-index <n> | --x <x> --y <y>) [--window-id <id> | --window-index <n>] [--click-count <n>] [--mouse-button <left|right|middle>] [--modifiers <modifier-chord>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer drag` — Drag between app elements or window coordinates. Syntax: ``orca computer drag --app <app> (--from-element-index <n> --to-element-index <n> | --from-x <x> --from-y <y> --to-x <x> --to-y <y>) [--window-id <id> | --window-index <n>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer get-app-state` — Capture a compact accessibility snapshot of an app. Syntax: ``orca computer get-app-state --app <name|bundle|pid:N> [--window-id <id> | --window-index <n>] [--worktree <selector> | --session <id>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer hotkey` — Press a platform-aware key combination. Syntax: ``orca computer hotkey --app <app> --key <key-combo> [--window-id <id> | --window-index <n>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer list-apps` — List running apps available to computer-use. Syntax: ``orca computer list-apps [--json]``.
- `orca computer list-windows` — List windows for an app available to computer-use. Syntax: ``orca computer list-windows --app <name|bundle|pid:N> [--json]``.
- `orca computer paste-text` — Paste exact text at the current app focus. Syntax: ``orca computer paste-text --app <app> (--text <text> | --text-stdin) [--window-id <id> | --window-index <n>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer perform-secondary-action` — Perform an advertised secondary accessibility action. Syntax: ``orca computer perform-secondary-action --app <app> --element-index <n> --action <name> [--window-id <id> | --window-index <n>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer permissions` — Open computer-use permission setup. Syntax: ``orca computer permissions [--id <accessibility|screenshots>] [--json]``.
- `orca computer press-key` — Press a single key such as Return or Escape. Syntax: ``orca computer press-key --app <app> --key <key> [--window-id <id> | --window-index <n>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer scroll` — Scroll an app element or window coordinate. Syntax: ``orca computer scroll --app <app> (--element-index <n> | --x <x> --y <y>) --direction <up|down|left|right> [--window-id <id> | --window-index <n>] [--pages <n>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer set-value` — Set the value of a settable app element. Syntax: ``orca computer set-value --app <app> --element-index <n> (--value <text> | --value-stdin) [--window-id <id> | --window-index <n>] [--restore-window] [--no-screenshot] [--json]``.
- `orca computer type-text` — Type literal text at the current app focus. Syntax: ``orca computer type-text --app <app> (--text <text> | --text-stdin) [--window-id <id> | --window-index <n>] [--restore-window] [--no-screenshot] [--json]``.

### `console`
- `orca console` — Show captured console log entries. Syntax: ``orca console [--limit <n>] [--worktree <selector>] [--json]``.

### `cookie`
- `orca cookie delete` — Delete a cookie by name. Syntax: ``orca cookie delete --name <n> [--domain <d>] [--url <u>] [--worktree <selector>] [--json]``.
- `orca cookie get` — Get cookies for the active tab (optionally filter by URL). Syntax: ``orca cookie get [--url <url>] [--worktree <selector>] [--json]``.
- `orca cookie set` — Set a cookie. Syntax: ``orca cookie set --name <n> --value <v> [--domain <d>] [--path <p>] [--secure] [--httpOnly] [--sameSite <s>] [--expires <epoch>] [--worktree <selector>] [--json]``.

### `dblclick`
- `orca dblclick` — Double-click element by ref. Syntax: ``orca dblclick --element <ref> [--worktree <selector>] [--json]``.

### `diagnostics`
- `orca diagnostics memory` — Collect a memory snapshot for Orca and managed terminals. Syntax: ``orca diagnostics memory [--json]``.

### `dialog`
- `orca dialog accept` — Accept a browser dialog. Syntax: ``orca dialog accept [--text <text>] [--worktree <selector>] [--json]``.
- `orca dialog dismiss` — Dismiss a browser dialog. Syntax: ``orca dialog dismiss [--worktree <selector>] [--json]``.

### `download`
- `orca download` — Download a file by clicking a selector. Syntax: ``orca download --selector <ref> --path <path> [--worktree <selector>] [--json]``.

### `drag`
- `orca drag` — Drag from one element to another. Syntax: ``orca drag --from <ref> --to <ref> [--worktree <selector>] [--json]``.

### `emulator`
- `orca emulator attach` — Attach/start helper for a device and make it active for the worktree. Syntax: ``orca emulator attach [device] [--worktree <selector>] [--focus] [--json]``.
- `orca emulator ax` — Dump the accessibility tree (Android uiautomator; iOS serve-sim AX, frames 0..1). Syntax: ``orca emulator ax [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator button` — Hardware button (home, side_button, etc.). Syntax: ``orca emulator button <name> [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator devices` — List all emulator devices/AVDs across iOS and Android. Syntax: ``orca emulator devices [--worktree <selector>] [--json]``.
- `orca emulator exec` — Raw passthrough (e.g. orca emulator exec --command "tap 0.5 0.7" or "ca-debug blended on"). Syntax: ``orca emulator exec --command <cmd> [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator gesture` — Send a multi-point gesture sequence. Syntax: ``orca emulator gesture '<json>' [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator install` — Install an APK onto the target Android device. Syntax: ``orca emulator install <apkPath> [--reinstall] [--device <id>] [--json]``.
- `orca emulator kill` — Stop helper for device. Syntax: ``orca emulator kill [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator launch` — Launch an Android app by package (and optional activity). Syntax: ``orca emulator launch <package> [--activity <name>] [--device <id>] [--json]``.
- `orca emulator list` — List available/running emulators (Orca-managed + raw serve-sim). Syntax: ``orca emulator list [--worktree <selector>] [--json]``.
- `orca emulator logcat` — Capture a one-shot logcat dump from the Android device. Syntax: ``orca emulator logcat [--lines <n>] [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator permissions` — Grant/revoke an Android runtime permission, or reset all runtime grants. Syntax: ``orca emulator permissions <grant|revoke> <package> <permission> [--device <id>] [--json] orca emulator permissions reset [--device <id>] [--json]``.
- `orca emulator rotate` — Rotate device. Syntax: ``orca emulator rotate <orientation> [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator shutdown` — Stop helper and shut down the simulator device. Syntax: ``orca emulator shutdown [--device <id>] [--emulator <id>] [--worktree <selector>] [--json]``.
- `orca emulator tap` — Tap at normalized 0..1 coords (preferred for single taps). Syntax: ``orca emulator tap <x> <y> [--device <id>] [--worktree <selector>] [--json]``.
- `orca emulator type` — Type text (US ASCII only). Syntax: ``orca emulator type <text> [--device <id>] [--worktree <selector>] [--json]``.

### `environment`
- `orca environment add` — Save a remote Orca runtime environment from a pairing code. Syntax: ``orca environment add --name <name> --pairing-code <code> [--json]``.
- `orca environment list` — List saved Orca runtime environments. Syntax: ``orca environment list [--json]``.
- `orca environment rm` — Remove one saved Orca runtime environment. Syntax: ``orca environment rm --environment <selector> [--json]``.
- `orca environment show` — Show one saved Orca runtime environment. Syntax: ``orca environment show --environment <selector> [--json]``.

### `eval`
- `orca eval` — Evaluate JavaScript in the browser page context. Syntax: ``orca eval --expression <js> [--worktree <selector>] [--json]``.

### `exec`
- `orca exec` — Run any agent-browser command against the active browser tab. Syntax: ``orca exec --command "<agent-browser command>" [--worktree <selector>] [--json]``.

### `file`
- `orca file diff` — Open a workspace file diff in the Orca editor. Syntax: ``orca file diff <path> [--staged] [--worktree <selector>] [--json]``.
- `orca file open` — Open a workspace file in the Orca editor. Syntax: ``orca file open <path> [--worktree <selector>] [--json]``.
- `orca file open-changed` — Open all git-changed files for a workspace. Syntax: ``orca file open-changed [--mode edit|diff|both] [--worktree <selector>] [--json]``.

### `fill`
- `orca fill` — Clear and fill a browser input by ref. Syntax: ``orca fill --element <ref> --value <text> [--worktree <selector>] [--json]``.

### `find`
- `orca find` — Find element by semantic locator and perform action. Syntax: ``orca find --locator <type> --value <text> --action <action> [--text <text>] [--worktree <selector>] [--json]``.

### `focus`
- `orca focus` — Focus a browser element by ref. Syntax: ``orca focus --element <ref> [--worktree <selector>] [--json]``.

### `forward`
- `orca forward` — Navigate forward in browser history. Syntax: ``orca forward [--worktree <selector>] [--json]``.

### `full-screenshot`
- `orca full-screenshot` — Capture a full-page screenshot (beyond viewport). Syntax: ``orca full-screenshot [--format <png|jpeg>] [--worktree <selector>] [--json]``.

### `geolocation`
- `orca geolocation` — Override browser geolocation. Syntax: ``orca geolocation --latitude <lat> --longitude <lon> [--accuracy <n>] [--worktree <selector>] [--json]``.

### `get`
- `orca get` — Get element property (text, html, value, url, title, count, box). Syntax: ``orca get --what <property> [--element <ref>] [--worktree <selector>] [--json]``.

### `goto`
- `orca goto` — Navigate the active browser tab to a URL. Syntax: ``orca goto --url <url> [--worktree <selector>] [--json]``.

### `highlight`
- `orca highlight` — Highlight an element by selector. Syntax: ``orca highlight --selector <ref> [--worktree <selector>] [--json]``.

### `host`
- `orca host list` — List every machine this Orca host can target, and how to name each one. Syntax: ``orca host list [--json]``.
- `orca host name` — Show or set the name this Orca runtime reports to connected clients. Syntax: ``orca host name [--name <name>] [--json]``.

### `hover`
- `orca hover` — Hover over a browser element by ref. Syntax: ``orca hover --element <ref> [--worktree <selector>] [--json]``.

### `inserttext`
- `orca inserttext` — Insert text without key events. Syntax: ``orca inserttext --text <text> [--worktree <selector>] [--json]``.

### `intercept`
- `orca intercept disable` — Disable request interception. Syntax: ``orca intercept disable [--worktree <selector>] [--json]``.
- `orca intercept enable` — Enable request interception (pause matching requests). Syntax: ``orca intercept enable [--patterns <glob,...>] [--worktree <selector>] [--json]``.
- `orca intercept list` — List paused (intercepted) requests. Syntax: ``orca intercept list [--worktree <selector>] [--json]``.

### `is`
- `orca is` — Check element state (visible, enabled, checked). Syntax: ``orca is --what <state> --element <ref> [--worktree <selector>] [--json]``.

### `keypress`
- `orca keypress` — Press a key (Enter, Tab, Escape, ArrowDown, etc.). Syntax: ``orca keypress --key <name> [--worktree <selector>] [--json]``.

### `linear`
- `orca linear assignee clear` — Clear a Linear issue assignee. Syntax: ``orca linear assignee clear [<id>] [--current] [--workspace <id>] [--json]``.
- `orca linear assignee set` — Assign a Linear issue. Syntax: ``orca linear assignee set [<id>] [--current] (--me | --to-id <userId>) [--workspace <id>] [--json]``.
- `orca linear attach` — Attach a link to a Linear issue. Syntax: ``orca linear attach [<id>] [--current] --url <url> [--title <title>] [--write-id <uuid>] [--workspace <id>] [--json]``.
- `orca linear comment add` — Add a comment to a Linear issue. Syntax: ``orca linear comment add [<id>] [--current] (--body <text> | --body-file <path|->) [--reply-to <commentId>] [--write-id <uuid>] [--workspace <id>] [--json]``.
- `orca linear create` — Create a Linear issue. Syntax: ``orca linear create --title <title> [--body <text> | --body-file <path|->] [--team <key|id>] [--project <projectId-or-exact-name>] [--state <stateId|exact-name>] [--assignee me|<userId>] [--priority none|low|medium|high|urgent] [--estimate <number>] [--due-date <yyyy-mm-dd>] [--label <labelId-or-exact-name>]... [--parent <id> | --parent-current] [--write-id <uuid>] [--workspace <id>] [--json]``.
- `orca linear due-date clear` — Clear a Linear issue due date. Syntax: ``orca linear due-date clear [<id>] [--current] [--workspace <id>] [--json]``.
- `orca linear due-date set` — Set a Linear issue due date. Syntax: ``orca linear due-date set [<id>] [--current] --to <yyyy-mm-dd> [--workspace <id>] [--json]``.
- `orca linear estimate clear` — Clear a Linear issue estimate. Syntax: ``orca linear estimate clear [<id>] [--current] [--workspace <id>] [--json]``.
- `orca linear estimate set` — Set a Linear issue estimate. Syntax: ``orca linear estimate set [<id>] [--current] --to <number> [--workspace <id>] [--json]``.
- `orca linear issue` — Read Linear issue context for agents. Syntax: ``orca linear issue [<id>] [--current] [--comments] [--children] [--depth <n>] [--attachments] [--relations] [--activity] [--full] [--workspace <id>] [--json]``.
- `orca linear label add` — Add labels to a Linear issue. Syntax: ``orca linear label add [<id>] [--current] --label <labelId-or-exact-name>... [--workspace <id>] [--json]``.
- `orca linear label remove` — Remove labels from a Linear issue. Syntax: ``orca linear label remove [<id>] [--current] --label <labelId-or-exact-name>... [--workspace <id>] [--json]``.
- `orca linear label set` — Replace labels on a Linear issue. Syntax: ``orca linear label set [<id>] [--current] --label <labelId-or-exact-name>... [--workspace <id>] [--json]``.
- `orca linear list` — List Linear issues for task triage. Syntax: ``orca linear list [--filter assigned|created|all|completed|open] [--team <key|id>] [--limit <n>] [--workspace <id>|all] [--json]``.
- `orca linear list-issues` — List Linear issues with MCP-compatible filters. Syntax: ``orca linear list-issues [--team <team>] [--cycle <cycle>] [--label <label>] [--limit <n>] [--query <text>] [--state <state>] [--cursor <cursor>] [--order-by createdAt|updatedAt] [--project <project>] [--release <release>] [--assignee <user|me|null>] [--delegate <user|me|null>] [--parent-id <issue|null>] [--priority <0-4>] [--created-at <datetime|duration>] [--updated-at <datetime|duration>] [--include-archived] [--workspace <id>|all] [--json]``.
- `orca linear priority clear` — Clear a Linear issue priority. Syntax: ``orca linear priority clear [<id>] [--current] [--workspace <id>] [--json]``.
- `orca linear priority set` — Set a Linear issue priority. Syntax: ``orca linear priority set [<id>] [--current] --to none|low|medium|high|urgent [--workspace <id>] [--json]``.
- `orca linear project list` — List connected Linear projects. Syntax: ``orca linear project list [--query <text>] [--limit <n>] [--workspace <id>|all] [--json]``.
- `orca linear relation add` — Add a Linear issue relation. Syntax: ``orca linear relation add [<id>] [--current] --related <issue> --type blocks|blocked-by|related|duplicate-of [--workspace <id>] [--json]``.
- `orca linear relation remove` — Remove a Linear issue relation. Syntax: ``orca linear relation remove [<id>] [--current] --related <issue> --type blocks|blocked-by|related|duplicate-of [--workspace <id>] [--json]``.
- `orca linear save-issue` — Create or update a Linear issue. Syntax: ``orca linear save-issue [<id>] [--current] [--team <key|id>] [--title <title>] [--description <text> | --body-file <path|->] [--state <state>] [--assignee me|<user>|null] [--priority none|low|medium|high|urgent] [--estimate <number>|null] [--due-date <yyyy-mm-dd>|null] [--label <label>...] [--project <project>|null] [--parent-id <issue>|null] [--write-id <uuid>] [--workspace <id>] [--json]``.
- `orca linear search` — Search connected Linear workspaces. Syntax: ``orca linear search <query> [--limit <n>] [--workspace <id>|all] [--json]``.
- `orca linear status set` — Set a Linear issue status. Syntax: ``orca linear status set [<id>] [--current] --to <state> [--workspace <id>] [--json]``.
- `orca linear team labels` — List Linear team labels. Syntax: ``orca linear team labels --team <key|id> [--workspace <id>] [--json]``.
- `orca linear team list` — List connected Linear teams. Syntax: ``orca linear team list [--workspace <id>|all] [--json]``.
- `orca linear team members` — List Linear team members. Syntax: ``orca linear team members --team <key|id> [--workspace <id>] [--json]``.
- `orca linear team states` — List Linear team workflow states. Syntax: ``orca linear team states --team <key|id> [--workspace <id>] [--json]``.

### `mouse`
- `orca mouse down` — Press mouse button. Syntax: ``orca mouse down [--button <left|right|middle>] [--worktree <selector>] [--json]``.
- `orca mouse move` — Move mouse to x,y coordinates. Syntax: ``orca mouse move --x <n> --y <n> [--worktree <selector>] [--json]``.
- `orca mouse up` — Release mouse button. Syntax: ``orca mouse up [--button <left|right|middle>] [--worktree <selector>] [--json]``.
- `orca mouse wheel` — Scroll wheel. Syntax: ``orca mouse wheel --dy <n> [--dx <n>] [--worktree <selector>] [--json]``.

### `network`
- `orca network` — Show captured network requests. Syntax: ``orca network [--limit <n>] [--worktree <selector>] [--json]``.

### `open`
- `orca open` — Launch Orca and wait for the runtime to be reachable. Syntax: ``orca open [--json]``.

### `open-url`
- `orca open-url` — Open a URL on the paired client that hosts this terminal. Syntax: ``orca open-url --url <url> [--worktree <selector>] [--json]``.

### `orchestration`
- `orca orchestration ask` — Ask the coordinator a question and block until answered. Syntax: ``orca orchestration ask (--question <text> | --resume <message_id>) [--to <run:id>] [--run <run_id>] [--options <csv>] [--timeout-ms <n>] [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration check` — Check messages for a terminal. Syntax: ``orca orchestration check [--terminal <handle>] [--run <run_id>] [--ack <delivery_id>] [--unread | --peek | --all] [--types <type,...>] [--format] [--wait] [--timeout-ms <n>] [--retry-request <id>] [--json]``.
- `orca orchestration coordinator-start` — Retired: load the current orchestration skill. Syntax: ``orca orchestration coordinator-start --spec <text> [--from <handle>] [--poll-interval-ms <n>] [--max-concurrent <n>] [--worktree <selector>] [--json]``.
- `orca orchestration coordinator-stop` — Retired: load the current orchestration skill. Syntax: ``orca orchestration coordinator-stop [--json]``.
- `orca orchestration dispatch` — Dispatch a task to a terminal. Syntax: ``orca orchestration dispatch --task <task_id> --to <handle> [--from <handle>] [--run <run_id>] [--inject] [--dry-run] [--return-preamble] [--retry-request <id>] [--json]``.
- `orca orchestration dispatch-show` — Show dispatch context for a task. Syntax: ``orca orchestration dispatch-show --task <task_id> [--preamble] [--from <handle>] [--json]``.
- `orca orchestration gate-create` — Create a decision gate blocking a task. Syntax: ``orca orchestration gate-create --task <task_id> --question <text> [--options <json_array>] [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration gate-list` — List decision gates. Syntax: ``orca orchestration gate-list [--task <task_id>] [--status <status>] [--run <run_id>] [--from <handle>] [--json]``.
- `orca orchestration gate-resolve` — Resolve a pending decision gate. Syntax: ``orca orchestration gate-resolve --id <gate_id> --resolution <text> [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration inbox` — Show messages across (or for) recipients. Syntax: ``orca orchestration inbox [--limit <n>] [--terminal <handle>] [--full] [--json]``.
- `orca orchestration reply` — Reply to a message. Syntax: ``orca orchestration reply --id <msg_id> --body <text> [--run <run_id>] [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration request-show` — Ask whether one orchestration mutation request already took effect. Syntax: ``orca orchestration request-show --request <request_id> [--json]``.
- `orca orchestration reset` — Reset one explicit orchestration state scope. Syntax: ``orca orchestration reset (--all | --tasks | --messages) [--retry-request <id>] [--json]``.
- `orca orchestration run-create` — Create and bind a lightweight orchestration Run. Syntax: ``orca orchestration run-create --objective <text> [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration run-current` — Show the Run bound to this coordinator terminal. Syntax: ``orca orchestration run-current [--from <handle>] [--json]``.
- `orca orchestration run-list` — List lightweight orchestration Runs. Syntax: ``orca orchestration run-list [--limit <n>] [--cursor <cursor>] [--json]``.
- `orca orchestration run-show` — Show one lightweight orchestration Run. Syntax: ``orca orchestration run-show --id <run_id> [--json]``.
- `orca orchestration run-use` — Bind this coordinator terminal to an existing Run. Syntax: ``orca orchestration run-use --id <run_id> [--from <handle>] [--takeover-legacy] [--retry-request <id>] [--json]``.
- `orca orchestration send` — Send an inter-agent message. Syntax: ``orca orchestration send --subject <text> [--to <run:id|dispatch:id|legacy_handle>] [--run <run_id>] [--from <handle>] [--body <text>] [--type <type>] [--priority <level>] [--thread-id <id>] [--payload <json>] [--task-id <id>] [--dispatch-id <id>] [--outcome <succeeded|failed>] [--files-modified <csv>] [--report-path <path>] [--phase <text>] [--retry-request <id>] [--json]``.
- `orca orchestration task-create` — Create an orchestration task. Syntax: ``orca orchestration task-create --spec <text> [--task-title <text>] [--display-name <text>] [--deps <json_array>] [--parent <task_id>] [--run <run_id>] [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration task-list` — List orchestration tasks. Syntax: ``orca orchestration task-list [--status <status>] [--ready] [--brief] [--run <run_id>] [--from <handle>] [--json]``.
- `orca orchestration task-update` — Update a task status. Syntax: ``orca orchestration task-update --id <task_id> --status <status> [--result <json>] [--run <run_id>] [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration worker-abandon` — Fence a worker without claiming its process stopped. Syntax: ``orca orchestration worker-abandon --dispatch <dispatch_id> [--retry-request <id>] [--json]``.
- `orca orchestration worker-list` — List supervised worker terminal resource accounting. Syntax: ``orca orchestration worker-list [--run <run_id>] [--terminal-state <active|reclaimable|retained|release_pending|release_unknown|released>] [--include-remote] [--cursor <cursor>] [--limit <1-100>] [--json]``.
- `orca orchestration worker-read` — Read bounded output from one supervised worker. Syntax: ``orca orchestration worker-read --dispatch <dispatch_id> [--source <auto|transcript|terminal>] [--cursor <cursor>] [--limit <n>] [--json]``.
- `orca orchestration worker-release` — Release the terminal of one settled supervised worker. Syntax: ``orca orchestration worker-release --dispatch <dispatch_id> [--retry-request <id>] [--json]``.
- `orca orchestration worker-retain` — Keep one supervised worker terminal live for debugging. Syntax: ``orca orchestration worker-retain --dispatch <dispatch_id> [--retry-request <id>] [--json]``.
- `orca orchestration worker-show` — Inspect one supervised worker Dispatch. Syntax: ``orca orchestration worker-show --dispatch <dispatch_id> [--json]``.
- `orca orchestration worker-start` — Start one supervised worker on the Run home or a connected Orca server. Syntax: ``orca orchestration worker-start (--task <task_id> | --spec <text>) [--on <saved-environment>] [--worktree <current|selector|new-child|new-top-level>] (--agent <agent> | --terminal <handle>) [--task-title <text>] [--deps <json_array>] [--parent <task_id>] [--model <id>] [--effort <level>] [--name <name>] [--repo <selector>] [--base-branch <ref>] [--display-name <text>] [--comment <text>] [--setup <run|skip|inherit>] [--retry-of <dispatch_id>] [--timeout-ms <n>] [--run <run_id>] [--from <handle>] [--retry-request <id>] [--json]``.
- `orca orchestration worker-stop` — Fence one Dispatch and stop its supervised agent terminal. Syntax: ``orca orchestration worker-stop --dispatch <dispatch_id> [--retry-request <id>] [--json]``.

### `pdf`
- `orca pdf` — Export the active browser tab as PDF. Syntax: ``orca pdf [--worktree <selector>] [--json]``.

### `profile`
- `orca profile state exports` — List retained SQLite backups and JSON exports for profile-state recovery. Syntax: ``orca profile state exports [--json]``.
- `orca profile state rollback` — Restore a SQLite backup or retained JSON export, or keep the current JSON or SQLite profile. Syntax: ``orca profile state rollback (--backup <id> | --revision <revision> | --current-json | --current-sqlite) [--json]``.

### `project`
- `orca project list` — List durable projects known to Orca. Syntax: ``orca project list [--json]``.
- `orca project setup-clone` — Make a project available on a host by cloning a repository. Syntax: ``orca project setup-clone --project <id> --host <host-id> --url <clone-url> --destination <path> [--display-name <name>] [--json]``.
- `orca project setup-create` — Create independent project host setup metadata. Syntax: ``orca project setup-create --project <id> --host <host-id> [--setup-id <id>] [--path <path>] [--kind git|folder] [--display-name <name>] [--worktree-base-path <path>] [--git-username <name>] [--state ready|not-set-up|setting-up|error|unsupported] [--method imported-existing-folder|cloned|provisioned] [--json]``.
- `orca project setup-delete` — Remove a project host setup. Syntax: ``orca project setup-delete --setup <setup-id> [--json]``.
- `orca project setup-existing-folder` — Make a project available on a host by importing an existing folder. Syntax: ``orca project setup-existing-folder --project <id> --host <host-id> --path <path> [--kind git|folder] [--display-name <name>] [--json]``.
- `orca project setup-update` — Update project host setup metadata. Syntax: ``orca project setup-update --setup <setup-id> [--display-name <name>] [--path <path>] [--worktree-base-path <path>] [--git-username <name>] [--kind git|folder] [--state ready|not-set-up|setting-up|error|unsupported] [--method legacy-repo|imported-existing-folder|cloned|provisioned] [--json]``.
- `orca project setups` — List project host setups. Syntax: ``orca project setups [--project <id>] [--host <host-id>] [--json]``.

### `reload`
- `orca reload` — Reload the active browser tab. Syntax: ``orca reload [--worktree <selector>] [--json]``.

### `repo`
- `orca repo add` — Add a project to Orca by filesystem path. Syntax: ``orca repo add --path <path> [--json]``.
- `orca repo list` — List repos registered in Orca. Syntax: ``orca repo list [--json]``.
- `orca repo search-refs` — Search branch/tag refs within a repo. Syntax: ``orca repo search-refs --repo <selector> --query <text> [--limit <n>] [--json]``.
- `orca repo set-base-ref` — Set the repo's default base ref for future worktrees. Syntax: ``orca repo set-base-ref --repo <selector> --ref <ref> [--json]``.
- `orca repo show` — Show one registered repo. Syntax: ``orca repo show --repo <selector> [--json]``.

### `screenshot`
- `orca screenshot` — Capture a viewport screenshot of the active browser tab. Syntax: ``orca screenshot [--format <png|jpeg>] [--worktree <selector>] [--json]``.

### `scroll`
- `orca scroll` — Scroll the browser viewport. Syntax: ``orca scroll --direction <up|down> [--amount <pixels>] [--worktree <selector>] [--json]``.

### `scrollintoview`
- `orca scrollintoview` — Scroll element into view. Syntax: ``orca scrollintoview --element <ref> [--worktree <selector>] [--json]``.

### `search`
- `orca search` — Search the full text of agent sessions indexed on the selected Orca host. Syntax: ``orca search <query> [--scope conversation|all] [--fresh] [--limit <n>] [--cursor <c>] [--agent <id>] [--path <p>] [--since <iso>] [--sort relevance|newest] [--debug] [--json] orca search --index-status [--json]``.

### `select`
- `orca select` — Select a dropdown option by ref. Syntax: ``orca select --element <ref> --value <value> [--worktree <selector>] [--json]``.

### `select-all`
- `orca select-all` — Select all text in an input by ref. Syntax: ``orca select-all --element <ref> [--worktree <selector>] [--json]``.

### `serve`
- `orca serve` — Start an Orca runtime server without opening a desktop window. Syntax: ``orca serve [--port <port>] [--pairing-address <host>] [--mobile-pairing] [--no-pairing] [--project-root <path>] [--recipe-json] [--json]``.

### `set`
- `orca set credentials` — Set HTTP auth credentials. Syntax: ``orca set credentials --user <user> --pass <pass> [--worktree <selector>] [--json]``.
- `orca set device` — Emulate a device. Syntax: ``orca set device --name <device> [--worktree <selector>] [--json]``.
- `orca set headers` — Set extra HTTP headers. Syntax: ``orca set headers --headers <json> [--worktree <selector>] [--json]``.
- `orca set media` — Set color scheme and reduced motion preferences. Syntax: ``orca set media [--color-scheme <dark|light>] [--reduced-motion <reduce|no-preference>] [--worktree <selector>] [--json]``.
- `orca set offline` — Toggle offline mode. Syntax: ``orca set offline [--state <on|off>] [--worktree <selector>] [--json]``.

### `skills`
- `orca skills get` — Print a version-matched skill guide as Markdown. Syntax: ``orca skills get <topic> [--full | --reference <name>] [--json]``.
- `orca skills install` — Install bundled Orca skills via the community skills CLI. Syntax: ``orca skills install [--skill <name>]... [--all] [--agent <name>[,<name>]] [--local] [--dry-run] [--json]``.
- `orca skills installed` — List installed skill selectors. Syntax: ``orca skills installed [--json]``.
- `orca skills list` — List version-matched skill guides bundled with this Orca CLI. Syntax: ``orca skills list [--json]``.
- `orca skills share` — Publish explicitly selected installed skills behind one unlisted link. Syntax: ``orca skills share --skill <selector> [--skill <selector> ...] --bundle-name <name> [--release-notes <text>] [--json]``.
- `orca skills update` — Update already-installed Orca skills via the community skills CLI. Syntax: ``orca skills update [--skill <name>]... [--all] [--local] [--dry-run] [--json]``.

### `snapshot`
- `orca snapshot` — Capture an accessibility snapshot of the active browser tab. Syntax: ``orca snapshot [--worktree <selector>] [--json]``.

### `status`
- `orca status` — Show app/runtime/graph readiness. Syntax: ``orca status [--json]``.

### `storage`
- `orca storage local clear` — Clear all localStorage. Syntax: ``orca storage local clear [--worktree <selector>] [--json]``.
- `orca storage local get` — Get a localStorage value by key. Syntax: ``orca storage local get --key <key> [--worktree <selector>] [--json]``.
- `orca storage local set` — Set a localStorage value. Syntax: ``orca storage local set --key <key> --value <value> [--worktree <selector>] [--json]``.
- `orca storage session clear` — Clear all sessionStorage. Syntax: ``orca storage session clear [--worktree <selector>] [--json]``.
- `orca storage session get` — Get a sessionStorage value by key. Syntax: ``orca storage session get --key <key> [--worktree <selector>] [--json]``.
- `orca storage session set` — Set a sessionStorage value. Syntax: ``orca storage session set --key <key> --value <value> [--worktree <selector>] [--json]``.

### `tab`
- `orca tab close` — Close a browser tab. Syntax: ``orca tab close [--index <n>] [--worktree <selector>] [--json]``.
- `orca tab create` — Create a new browser tab in the current worktree. Syntax: ``orca tab create [--url <url>] [--worktree <selector>] [--profile <id>] [--json]``.
- `orca tab current` — Show the current browser tab. Syntax: ``orca tab current [--worktree <selector|all>] [--json]``.
- `orca tab list` — List open browser tabs. Syntax: ``orca tab list [--worktree <selector|all>] [--show-profile] [--json]``.
- `orca tab profile clone` — Clone a browser tab into a different browser profile. Syntax: ``orca tab profile clone --profile <id> [--page <id>] [--worktree <selector>] [--json]``.
- `orca tab profile create` — Create a browser session profile for browser tabs. Syntax: ``orca tab profile create --label <name> [--scope <isolated|imported>] [--json]``.
- `orca tab profile delete` — Delete a browser session profile used by browser tabs. Syntax: ``orca tab profile delete --profile <id> [--json]``.
- `orca tab profile list` — List browser session profiles available to browser tabs. Syntax: ``orca tab profile list [--json]``.
- `orca tab profile set` — Switch a browser tab to a different browser profile. Syntax: ``orca tab profile set (--page <id> | --worktree <selector>) --profile <id> [--json]``.
- `orca tab profile show` — Show the browser profile bound to a tab. Syntax: ``orca tab profile show --page <id> [--worktree <selector>] [--json]``.
- `orca tab profile use-default` — Switch a browser tab back to the default browser profile. Syntax: ``orca tab profile use-default --page <id> [--worktree <selector>] [--json]``.
- `orca tab show` — Show one browser tab by page id. Syntax: ``orca tab show --page <id> [--worktree <selector>] [--json]``.
- `orca tab switch` — Switch the active browser tab. Syntax: ``orca tab switch (--index <n> | --page <id>) [--worktree <selector>] [--focus] [--json]``.

### `terminal`
- `orca terminal close` — Close one terminal, its whole tab, or every terminal in a workspace. Syntax: ``orca terminal close ([--terminal <handle>] [--tab] | --worktree <selector> --all) [--json]``.
- `orca terminal create` — Create a terminal session in the current worktree. Syntax: ``orca terminal create [--worktree <selector>] [--title <name>] [--command <text>] [--shell <shell>] [--focus] [--json]``.
- `orca terminal list` — List live Orca-managed terminals. Syntax: ``orca terminal list [--worktree <selector>] [--limit <n>] [--include-visual-layouts] [--json]``.
- `orca terminal read` — Read bounded terminal output. Syntax: ``orca terminal read [--terminal <handle>] [--cursor <n>] [--limit <n>] [--screen] [--json]``.
- `orca terminal rename` — Set or clear the title of a terminal tab. Syntax: ``orca terminal rename [--terminal <handle>] [--title <text>] [--json]``.
- `orca terminal send` — Send input to a live terminal. Syntax: ``orca terminal send [--terminal <handle>] [--text <text>] [--enter] [--interrupt] [--wait-submit <seconds>] [--retry-request <id>] [--json]``.
- `orca terminal show` — Show terminal metadata and preview. Syntax: ``orca terminal show [--terminal <handle>] [--json]``.
- `orca terminal split` — Split an existing terminal pane. Syntax: ``orca terminal split [--terminal <handle>] [--direction horizontal|vertical] [--command <text>] [--json]``.
- `orca terminal switch` — Switch to a terminal tab in the UI. Syntax: ``orca terminal switch [--terminal <handle>] [--json]``.
- `orca terminal wait` — Wait for a terminal condition. Syntax: ``orca terminal wait [--terminal <handle>] --for exit|tui-idle [--timeout-ms <ms>] [--json]``.

### `type`
- `orca type` — Type text at the current browser focus. Syntax: ``orca type --input <text> [--worktree <selector>] [--json]``.

### `uncheck`
- `orca uncheck` — Uncheck a checkbox/radio by ref. Syntax: ``orca uncheck --element <ref> [--worktree <selector>] [--json]``.

### `upload`
- `orca upload` — Upload files to a file input element. Syntax: ``orca upload --element <ref> --files <path,...> [--worktree <selector>] [--json]``.

### `viewport`
- `orca viewport` — Set browser viewport size. Syntax: ``orca viewport --width <w> --height <h> [--scale <n>] [--mobile] [--worktree <selector>] [--json]``.

### `vm`
- `orca vm recipe doctor` — Validate a per-workspace environment recipe without provisioning by default. Syntax: ``orca vm recipe doctor <recipe-id> [--repo-path <path>] [--provision|--connect] [--json]``.

### `wait`
- `orca wait` — Wait for element, text, URL, load state, JS condition, or timeout. Syntax: ``orca wait [--selector <sel>] [--timeout <ms>] [--text <text>] [--url <pattern>] [--load <state>] [--fn <js>] [--state <hidden|visible>] [--worktree <selector>] [--json]``.

### `worktree`
- `orca worktree create` — Create a new Orca-managed worktree. Syntax: ``orca worktree create --name <name> [--repo <selector>|--project <id> [--host <host-id>]|--project-host-setup <id>] [--agent <id>] [--prompt <text>] [--setup run|skip|inherit] [--base-branch <ref>] [--issue <number>] [--linear-issue <identifier-or-url>] [--comment <text>] [--parent-worktree <selector>] [--no-parent] [--run-hooks] [--activate] [--json]``.
- `orca worktree current` — Show the Orca-managed worktree for the current directory. Syntax: ``orca worktree current [--json]``.
- `orca worktree list` — List Orca-managed worktrees. Syntax: ``orca worktree list [--repo <selector>] [--limit <n>] [--json]``.
- `orca worktree ps` — Show a compact orchestration summary across worktrees. Syntax: ``orca worktree ps [--limit <n>] [--json]``.
- `orca worktree rm` — Remove a worktree from Orca and git. Syntax: ``orca worktree rm --worktree <selector> [--force] [--run-hooks] [--allow-failed-archive-hook] [--json]``.
- `orca worktree set` — Update Orca metadata for a worktree. Syntax: ``orca worktree set --worktree <selector> [--display-name <name>] [--issue <number|null>] [--linear-issue <identifier-or-url|null>] [--comment <text>] [--workspace-status <id>] [--parent-worktree <selector>|--no-parent] [--json]``.
- `orca worktree show` — Show one worktree. Syntax: ``orca worktree show --worktree <selector> [--json]``.
