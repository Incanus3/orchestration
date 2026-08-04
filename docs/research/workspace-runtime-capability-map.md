# Workspace runtime command capability map

**Status:** Reviewed synthesis  
**Reviewed:** 2026-07-23  
**Installed build:** Orca 1.4.150 on Linux (`orca-ide`)  
**Discovery schema:** version 1, 206 leaf commands

## Purpose and evidence boundary

This document maps the installed Orca command surface into an operational model for agents and
maintainers. It distinguishes command contracts from dated runtime observations and identifies
behavior that still needs a controlled experiment.

The evidence order for automation design is:

1. `orca agent-context --json` from the installed build for command existence, paths, flags, usage,
   aliases, and machine-readable notes.
2. `orca skills get <topic> --full --json` for operational guidance matched to that CLI build.
3. Current official documentation for the public conceptual model and intended workflows.
4. Globally projected skill files for the guidance an agent actually receives, checked against the
   version-matched bundled guide when the two differ.
5. Read-only live probes for response envelopes and current runtime behavior; these observations do
   not become timeless capability claims.

On Linux outside an Orca-managed terminal, use `orca-ide`. Bare `orca` can resolve to the GNOME
screen reader. The command appendix preserves the canonical `orca` spelling emitted by the schema.

## Research method

- Read the complete installed root help and machine-readable agent context.
- Invoked `--help` for all 206 discovered leaf commands. All 205 parsed commands returned a usage
  surface. The one passthrough command, `claude-teams`, forwarded `--help` to `claude` and attempted
  to spawn it instead; the absent executable prevented a session from starting.
- Compared the projected `orca-cli` and `orchestration` skills with the build-matched guides exposed
  by `orca skills get`.
- Reviewed official CLI, worktree, agent-session, orchestration, automation, computer-use, and skill
  registry documentation.
- Used only read-only runtime queries for status, projects, repos, worktrees, terminals,
  orchestration, automations, environments, browser tabs, emulator discovery, and computer-use
  capabilities. No Orca worktree, terminal, message, task, gate, automation, environment, browser
  tab, emulator, or external ticket was created or changed.
- Probed invalid selectors to establish the JSON failure envelope. These probes targeted invented
  identifiers and did not address real runtime objects.

## Executive findings

1. **The CLI is a control client for an Orca runtime.** Most commands are RPCs to a running local or
   remote runtime; they are not standalone wrappers around Git, PTYs, browsers, or agents.
2. **A terminal is the execution primitive; an agent session is a recognized agent process inside
   one terminal in one worktree.** Every agent session uses a terminal, but a terminal can instead
   host a shell, server, test runner, or other process.
3. **Fresh agent session and fresh checkout are separate choices.** `terminal create --worktree
   active --command <agent>` starts a new session in the current checkout. `worktree create --agent
   <agent>` creates a checkout and starts the agent in its first terminal.
4. **Direct terminal control, full handoff, and supervised orchestration are distinct lanes.**
   Direct terminal input has no task provenance. A full handoff transfers ownership and stops
   monitoring. Orchestration retains coordinator ownership through task and dispatch state.
5. **The machine-readable schema is broader and more current than root help.** It exposes 206 leaf
   commands, including `orchestration ask` and Android emulator operations omitted from the root
   overview.
6. **Identifiers have different lifetimes.** Worktree selectors identify durable workspace records;
   terminal handles route to live panes and become stale; browser element refs expire on navigation;
   orchestration lifecycle authority comes from the active task and dispatch IDs, not from a
   terminal handle alone.
7. **JSON is reliable but not uniform.** Runtime RPCs normally use an envelope, while local discovery
   commands such as `agent-context` and `skills` return direct JSON documents.

## Capability taxonomy

| Capability | Commands | Owns or controls | Typical read path | Material mutation path |
| --- | ---: | --- | --- | --- |
| Runtime and discovery | 7 | Runtime reachability, diagnostics, command and skill discovery | `status`, `agent-context`, `skills list/get` | `open`, `serve`, diagnostic capture |
| Environments, projects, repos, and worktrees | 24 | Hosts, setups, registered repos, checkouts, lineage, workspace metadata | `environment/project/repo/worktree list/show`, `worktree ps/current` | setup/clone/add/update/delete, worktree create/set/remove |
| Terminals and agent sessions | 15 | Live process panes, agent detection, input/output, agent hooks | `terminal list/show/read/wait`, `agent hooks status` | create/send/interrupt/stop/close, hook changes, `claude-teams` |
| Files and editor UI | 3 | Orca editor and diff tabs | none without a UI effect | open files, diffs, or changed-file tabs |
| Structured orchestration | 16 | Messages, tasks, dispatches, gates, coordinator loop | list/inbox/peek/dispatch inspection | send/reply/ask, create/update/dispatch/reset, run/stop |
| Scheduled automations | 7 | Schedule, target, provider, session reuse, run history | list/show/runs | create/edit/remove/run |
| Embedded browser | 77 | Worktree-scoped tabs, profiles, navigation, page actions, storage, capture | snapshot/get/is/list/show/log reads | navigation, input, JS, profiles, cookies/storage, downloads |
| Desktop computer use | 14 | Native application accessibility and input | capabilities, app/window lists, app snapshot | clicks, typing, keys, values, scrolling, dragging, permissions |
| Mobile emulator | 16 | iOS/Android device selection and control | list/devices/accessibility/logcat | attach, input, app install/launch, permission, shutdown, passthrough |
| Linear integration | 27 | Connected Linear issue context and writes | issue/list/search/project/team reads | create/update/comment/attach/relations and field changes |

## Runtime and identity model

```text
Orca runtime environment
├── project
│   └── project-host setup
├── registered repository
│   └── worktree / folder workspace
│       ├── editor and diff tabs
│       ├── embedded browser pages
│       ├── emulator attachment
│       └── terminal pane (runtime-scoped handle)
│           ├── shell or arbitrary process
│           └── recognized agent process = agent session
└── runtime-global orchestration
    ├── message / thread
    ├── task and dependency graph
    ├── dispatch → terminal routing
    └── decision gate
```

The sidebar hierarchy and orchestration hierarchy are related but independent. Two agents can be
peer terminals in one worktree while one is the worker for a coordinator-owned dispatch. A child
worktree creates visible workspace lineage; it is not required merely to create a child task.

| Identity | Meaning and lifetime | Correct use |
| --- | --- | --- |
| Project, host, setup, or repo ID | Durable Orca record on a runtime | Select execution placement and backing repository |
| Worktree ID | Full `<repo-id>::<path>` address | Copy the full value; a repo ID alone cannot target the worktree |
| Worktree selector | `id:`, `name:`, `path:`, `branch:`, `issue:`, `active`, or `current` | Discovery and human-friendly targeting; prefer explicit server-side selectors for remote calls |
| Terminal handle | Live routing address for a pane/session | Re-list the exact worktree after runtime restart or `terminal_handle_stale`; use only the freshly discovered route even when its opaque string is unchanged |
| Browser page ID | Live tab address | Use for concurrent tab automation; re-list when the tab disappears |
| Browser element ref | Snapshot-local element address | Re-snapshot after navigation, tab switch, DOM-changing action, or stale-ref error |
| Task and dispatch IDs | Orchestration lifecycle authority | Include both in `worker_done` and heartbeat; a stale dispatch must not complete a retry |
| Message/thread IDs | Runtime orchestration conversation identity | Reply or continue a thread without using terminal output as a mailbox |

Messages, tasks, pending decision gates, and active dispatches persisted across a complete isolated
runtime restart on Orca 1.4.152. A worker recovered through exact-worktree re-listing retained
authority for its original task/dispatch pair, and a superseded pair could not complete the active
replacement. “Runtime-global” still means not scoped to one worktree; see the completed
[restart and retry experiment](../experiments/orca-orchestration-restart-retry-v1.md) for the tested
build, limits, and unsafe manual retry residue.

## Agent-session lifecycle

| Goal | Existing checkout | New isolated checkout |
| --- | --- | --- |
| Start | `orca terminal create --worktree active --command "codex" --json` | `orca worktree create --name <name> --agent codex --prompt <task> --json` |
| Choose context | `--worktree <selector>` | `--repo`, `--project` plus host/setup, base ref, and lineage flags |
| Obtain handle | Use `result.terminal.handle` | Prefer `result.agentTerminalHandle`; accept older `result.startupTerminal.handle`; otherwise re-list |
| Deliver first task | Wait for `tui-idle`, then `terminal send` | Use `--prompt` with `--agent`; use the two-step terminal path only when custom agent argv requires it |
| Inspect state | `worktree ps`, `terminal list`, `terminal show` | Same, with an explicit new-worktree selector |
| Read output | `terminal read`; page from `nextCursor` and observe `oldestCursor` | Same |
| Follow up | Read when uncertain, then `terminal send --text <text> --enter` | Same |
| Wait | `terminal wait --for tui-idle|exit --timeout-ms <n>` | Same |
| Interrupt | `terminal send --interrupt` | Same |
| Stop | `terminal close` for one pane/session; `terminal stop --worktree` for all terminals in a worktree | Same; do not remove the worktree merely to stop its agent |
| Recover | Re-list after a stale handle; create a new terminal if the process is gone | Re-list the worktree and terminal; preserve the checkout unless removal is explicitly intended |

The desktop UI exposes a restart chip for exited agent sessions. The installed CLI does not expose a
terminal restart command; its recovery path is discovery followed by a new terminal/session.

Agent state in `worktree ps` is derived from recognized agent behavior, including OSC title signals.
The observed agent record contains `agentType`, `state`, timestamps, prompt/task labels, and pane
relationships. A plain shell terminal has no agent identity merely because an agent could later be
started inside it.

## Interaction and coordination lanes

| Lane | Delivery and authority | Blocking and completion | Use when |
| --- | --- | --- | --- |
| Direct terminal input | Bytes/input sent to one live terminal handle | `terminal wait` can observe idle/exit, but there is no task receipt or completion authority | One-off prompt, shell input, or a session directly watched by the caller |
| Full handoff | Prompt delivered by `worktree create --agent --prompt` or `terminal send`; ownership transfers | Original actor stops monitoring; no task/dispatch lifecycle is created | Another agent or worktree should own the outcome |
| Structured message | Persistent runtime message to a handle or group; replies use message/thread identity | `check --wait` can block for selected types | Conversation or status must survive outside terminal scrollback |
| Blocking ask/reply | Worker calls `orchestration ask`; coordinator replies to the decision message | Worker call blocks until answer or timeout | A worker needs one authoritative answer |
| Supervised dispatch | Coordinator creates task, dispatches to one terminal, and injects a lifecycle preamble | Active `taskId` plus `dispatchId` and dispatched pane authorize `worker_done` | Ownership, dependencies, completion, escalation, or retries must be tracked |
| Coordinator loop | `orchestration run` creates and dispatches work under a concurrency limit | Query task/gate state; stop explicitly with `run-stop` | Orca should manage a decomposition rather than a manual coordinator loop |
| Decision gate | Gate blocks a task until `gate-resolve` records a decision | Distinct from worker `ask` | A coordinator-owned DAG requires an explicit promotion or branch decision |

Important semantics:

- `orchestration check` defaults to unread messages and marks them read. Use `--peek` for a
  non-consuming unread query or `--all` for non-consuming history.
- `check --wait` writes keepalive JSON to stderr every 15 seconds; this is process liveness, not an
  orchestration heartbeat. A timeout is a checkpoint, not evidence that a worker failed.
- `dispatch --inject` delivers task provenance and the worker contract. It is inappropriate for a
  full ownership handoff.
- `worker_done` must target the concrete coordinator and include both active IDs. Group delivery
  would create false completion mail.
- Terminal handles are routing metadata. Dispatch authority survives handle replacement only when
  the runtime can verify the dispatched pane and active task/dispatch pair.
- `orchestration reset` is runtime-global recovery/abandonment, not routine cleanup.

## Machine-readable output and failure contracts

Most runtime RPC commands return:

```json
{
  "id": "<request-id>",
  "ok": true,
  "result": {},
  "_meta": {"runtimeId": "<runtime-id>"}
}
```

Observed failures returned a non-zero process exit with:

```json
{
  "id": "<request-id>",
  "ok": false,
  "error": {"code": "<stable-code>", "message": "<message>"},
  "_meta": {"runtimeId": "<runtime-id>"}
}
```

Read-only probes observed `selector_not_found`, `terminal_handle_stale`, and `emulator_error`. Scripts
should branch on `ok` and `error.code`, not parse the human message. The emulator list probe returned
`emulator_error` because `serve-sim` was absent.

Exceptions to the common envelope:

- `agent-context --json` returns `{schemaVersion, commandCount, commands}` directly.
- `skills list/get --json` return direct topic/Markdown documents.
- `orchestration check --wait` reserves stdout for its final response and emits keepalives on stderr.
- Browser screenshots, PDFs, downloads, diagnostics, and computer-use screenshots can create
  artifacts even when they do not change the target application.

## Read-only versus mutating commands

The following surface is read-only by default, subject to the noted flag exceptions:

- Discovery: `status`, `agent-context`, `skills list`, `skills get`.
- Environments and workspaces: `environment list/show`, `project list/setups`, `repo list/show/search-refs`,
  `worktree list/show/current/ps`, and `vm recipe doctor` without `--provision` or `--connect`.
- Sessions: `agent hooks status`, `terminal list/show/read/wait`.
- Orchestration: `inbox`, `task-list`, `dispatch-show`, `gate-list`, `check --peek`, `check --all`,
  and `dispatch --dry-run`.
- Automations: `list`, `show`, and `runs`.
- Browser: `tab list/show/current`, `tab profile list/show`, `snapshot`, `console`, `network`,
  `cookie get`, `storage local/session get`, `clipboard read`, `get`, `is`, and a side-effect-free
  `wait`.
- Computer use: `capabilities`, `list-apps`, `list-windows`, and `get-app-state`.
- Emulator: `list`, `devices`, `ax`, and `logcat`.
- Linear: `issue`, `list`, `list-issues`, `search`, `project list`, and
  `team labels/list/members/states`.

Everything else either changes Orca/runtime state, changes a target system, sends input, starts
external work, changes UI focus/navigation, or creates an artifact. In particular, these superficially
read-like operations are not pure reads:

- default `orchestration check` consumes unread state;
- `find` performs an action, and `wait --fn` can run page JavaScript with side effects;
- file open/diff commands change Orca UI state;
- screenshot/PDF/download/diagnostic capture writes an artifact;
- `claude-teams` is passthrough and does not intercept `--help`.

## Human gates and recovery-sensitive operations

Require explicit operator intent before:

- `worktree rm --force`, project setup deletion, environment removal, or any action that removes a
  checkout, branch, run history, or configured target;
- `orchestration reset`, manual task completion overrides, or gate resolution during active
  coordination;
- enabling or running an automation, changing a reused session target, or executing a precheck whose
  effects are not understood;
- agent hook changes, remote environment pairing, project cloning/provisioning, or VM recipe
  execution;
- Linear writes, external messages, form submissions, uploads/downloads, credential/header changes,
  browser JavaScript, or native computer-use actions with real-world effects;
- emulator app installation, permission changes, shutdown, or arbitrary passthrough execution.

Special recovery:

- Re-list the exact worktree after a stale terminal handle and use only that freshly discovered
  route. Its opaque string may equal the pre-restart value; never send through both references.
- Re-snapshot the browser after navigation or a stale element reference.
- Treat orchestration wait timeout as a liveness checkpoint; inspect task and terminal state before
  retrying.
- Use `dispatch-show` before manual task recovery and preserve the active dispatch identity.
- Use `orchestration reset` only when intentionally abandoning the selected runtime-global state.

## Cross-source discrepancies

| Finding | Installed schema | Skill guidance | Official docs | Operational conclusion |
| --- | --- | --- | --- | --- |
| CLI version flag | `--version` falls through to root help | Not promised | Not documented | Read the packaged app version; do not depend on `orca --version` |
| Root command overview | Installed and development builds omit `orchestration ask` and seven Android emulator commands; the development overview names 153 of 206 schema leaves literally | Guides use `ask`; emulator text is iOS-oriented | Orchestration docs use `ask`; current overview mentions mobile control | Treat root help as orientation and use `agent-context` for completeness |
| Help inertness | Installed and development builds expose 205 parsed commands and one passthrough; all development-build parsed help checks passed | Passthrough caveat is not prominent | Not covered | Gate probes on `argumentMode`; never invoke `--help` for passthrough commands |
| New-agent return handle | Current notes prefer `result.agentTerminalHandle`, then older `result.startupTerminal.handle` | Projected skill says to use `startupTerminal.handle` first | Docs tell callers to re-list when needed | Prefer the current schema note and retain both fallbacks |
| Worker placement | Build-matched orchestration guide defaults parallel workers to fresh terminals in the required worktree and allows new worktrees only on request or concrete conflict | Projected global guide also allows an independent isolated checkout by default | Worktree docs emphasize isolation; orchestration docs do not settle the default | A fresh worker is a terminal decision; create a worktree only for requested or concrete checkout isolation |
| Emulator scope | Schema exposes both iOS-oriented controls and Android devices/install/launch/logcat/permissions | General CLI guide describes an iOS simulator and delegates detail | Skills registry has separate iOS and Android guides | Consult the dedicated build-matched emulator guide before control; do not infer platform from root help |
| Orchestration structured fields | `send` exposes `--task-id`, `--dispatch-id`, `--files-modified`, `--report-path`, and `--phase` | Global guide demonstrates raw `--payload` JSON | Current docs prefer structured flags | Prefer structured flags; retain raw payload only for compatible custom data |

The projected `orca-cli` guide matched the bundled guide except for a trailing newline. The projected
`orchestration` guide lagged the bundled guide in its worker-placement rule. Build-matched guides
therefore need to win when global projection and installed behavior disagree.

## Development-build discovery conformance

The completed [Orca CLI discovery conformance v1
experiment](../experiments/orca-cli-discovery-conformance-v1.md) built Orca 1.4.151-rc.1 from source
in a disposable directory. All 205 parsed leaf-help checks and all 24 group-help checks matched the
206-command schema, including under an unresolved runtime selector. Root help omitted 53 literal
schema paths, confirming that it is a curated overview rather than an inventory.

The experiment established `argumentMode` as the help-safety contract: `parsed` commands intercept
help locally, while `passthrough` commands own every trailing argument and must be discovered from
their schema `usage` and `notes` without execution. `claude-teams` was the sole passthrough command
and correctly exposed no Orca flags.

## Completed follow-up evidence

The completed [agent handle recovery experiment](../experiments/orca-agent-handle-recovery-v1.md)
validated agent-first and same-worktree handles across plain and configured default-tab layouts.
Both current and legacy agent-first fields were present and equal. After a controlled runtime
restart, pre-list probes returned `terminal_handle_stale`; the exact-worktree list returned the same
opaque handle strings, after which a single-route send produced one prompt and one response. This
validates the sequence, not a causal re-registration mechanism.

The completed [orchestration restart and retry
experiment](../experiments/orca-orchestration-restart-retry-v1.md) established restart persistence
for messages, tasks, pending gates, and active dispatches on Orca 1.4.152. It also validated
post-re-list worker authority and stale-pair rejection. Its manual retry control left a superseded
dispatch marked active and hidden by `dispatch-show`. The follow-up [manual dispatch retry
experiment](../experiments/orca-manual-dispatch-retry-v1.md) validates a current-source patch that
atomically fails the active context, enforces the circuit breaker, retires legacy overlaps, and
returns newest-first history. Installed Orca 1.4.163 still exhibits the unsafe packaged behavior;
the local patch is retained as design evidence and is not planned for upstream publication.

The completed [automation semantics experiment](../experiments/orca-automation-semantics-v1.md)
established on installed Orca 1.4.162 that a manual run executes while disabled, manual runs bypass
prechecks, scheduled precheck failures produce skip evidence without a terminal, existing-workspace
session reuse falls back to a fresh terminal when the prior session is unavailable, and manual
reruns retain distinct run records. A delayed scheduled run executed within its one-minute grace
window; scheduled behavior while disabled, behavior after runtime downtime, and behavior outside the
grace window remain unverified.

## Sources

Local and installed sources reviewed on 2026-07-23:

- Orca 1.4.150 packaged desktop metadata and `orca-ide` launcher.
- `orca-ide agent-context --json` schema version 1 with 206 commands.
- `orca-ide skills get orca-cli --full --json` and `orca-ide skills get orchestration --full --json`.
- `~/.agents/skillsets/always-on/skills/orca-cli/SKILL.md`.
- `~/.agents/skillsets/always-on/skills/orchestration/SKILL.md`.
- Orca 1.4.151-rc.1 source commit
  [`1648251`](https://github.com/stablyai/orca/commit/1648251fb82fed419bb52231177de91a2b45a185),
  its locked disposable development build, and focused upstream CLI test suites.
- Orca 1.4.151-rc.1 source commit
  [`7ab6014`](https://github.com/stablyai/orca/commit/7ab601487c2e4c05b7067a5157e395300a0bdc0c)
  and the isolated agent handle recovery experiment.
- Orca 1.4.152 source commit
  [`ea2d3e0`](https://github.com/stablyai/orca/commit/ea2d3e05d664ab21ba35b5272004398daf2884cd)
  and the isolated orchestration restart and retry experiment.

Current official sources reviewed on 2026-07-23:

- [Orca CLI overview](https://www.onorca.dev/docs/cli/overview)
- [Orca CLI reference](https://www.onorca.dev/docs/cli/reference)
- [Orchestration](https://www.onorca.dev/docs/cli/orchestration)
- [Scheduled automations](https://www.onorca.dev/docs/cli/automations)
- [Worktrees](https://www.onorca.dev/docs/model/worktrees)
- [Agents and sessions](https://www.onorca.dev/docs/model/agents-sessions)
- [Computer use](https://www.onorca.dev/docs/cli/computer-use)
- [Skills registry and MCP](https://www.onorca.dev/docs/cli/skills)
- [Orca repository](https://github.com/stablyai/orca)

## Complete installed command map

This appendix is a static snapshot generated from the installed schema. Re-run
`orca agent-context --json` before depending on it after an Orca update.

### `agent`

- `orca agent hooks off` — Disable Orca-managed agent status hooks and remove local hook entries. Syntax: ``orca agent hooks off [--json]``.
- `orca agent hooks on` — Enable Orca-managed agent status hooks. Syntax: ``orca agent hooks on [--json]``.
- `orca agent hooks status` — Show whether Orca-managed agent status hooks are enabled. Syntax: ``orca agent hooks status [--json]``.

### `agent-context`

- `orca agent-context` — Print the machine-readable command schema for agents. Syntax: ``orca agent-context [--json]``.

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
- `orca computer click` — Click an app element or window coordinate. Syntax: ``orca computer click --app <app> (--element-index <n> | --x <x> --y <y>) [--window-id <id> | --window-index <n>] [--click-count <n>] [--mouse-button <left|right|middle>] [--restore-window] [--no-screenshot] [--json]``.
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
- `orca emulator ax` — Dump the Android accessibility (uiautomator) tree. Syntax: ``orca emulator ax [--device <id>] [--worktree <selector>] [--json]``.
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
- `orca linear relation remove` — Remove a Linear issue relation. Syntax: ``orca linear relation remove [<id>] [--current] --related <issue> --type blocks|blocked-by|related|duplicate-of [--workspace <id>] [--json]``. Aliases: `orca linear relation rm`.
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

### `orchestration`

- `orca orchestration ask` — Ask the coordinator a question and block until answered. Syntax: ``orca orchestration ask --to <handle> --question <text> [--options <csv>] [--timeout-ms <n>] [--from <handle>] [--json]``.
- `orca orchestration check` — Check messages for a terminal. Syntax: ``orca orchestration check [--terminal <handle>] [--unread | --peek | --all] [--types <type,...>] [--inject] [--wait] [--timeout-ms <n>] [--json] --unread (default): return only unread messages and mark them read. --peek: return only unread messages without marking them read. --all: return every message for the handle; does not mark read. --wait: block until a matching message arrives or --timeout-ms expires. Emits JSON keepalive lines to stderr every 15s so the caller can tell the process is alive. `_keepalive` is unrelated to heartbeat messages; `_heartbeat` remains as a deprecated compatibility alias. Filter with `jq "select(._keepalive|not)"` when merging streams.``.
- `orca orchestration dispatch` — Dispatch a task to a terminal. Syntax: ``orca orchestration dispatch --task <task_id> --to <handle> [--from <handle>] [--inject] [--dry-run] [--return-preamble] [--json]``.
- `orca orchestration dispatch-show` — Show dispatch context for a task. Syntax: ``orca orchestration dispatch-show --task <task_id> [--preamble] [--from <handle>] [--json]``.
- `orca orchestration gate-create` — Create a decision gate blocking a task. Syntax: ``orca orchestration gate-create --task <task_id> --question <text> [--options <json_array>] [--json]``.
- `orca orchestration gate-list` — List decision gates. Syntax: ``orca orchestration gate-list [--task <task_id>] [--status <status>] [--json]``.
- `orca orchestration gate-resolve` — Resolve a pending decision gate. Syntax: ``orca orchestration gate-resolve --id <gate_id> --resolution <text> [--json]``.
- `orca orchestration inbox` — Show messages across (or for) recipients. Syntax: ``orca orchestration inbox [--limit <n>] [--terminal <handle>] [--full] [--json]``.
- `orca orchestration reply` — Reply to a message. Syntax: ``orca orchestration reply --id <msg_id> --body <text> [--from <handle>] [--json]``.
- `orca orchestration reset` — Reset orchestration state (one scope; bare command resets all). Syntax: ``orca orchestration reset [--all | --tasks | --messages] [--json]``.
- `orca orchestration run` — Start the coordinator loop. Syntax: ``orca orchestration run --spec <text> [--from <handle>] [--poll-interval-ms <n>] [--max-concurrent <n>] [--worktree <selector>] [--json]``.
- `orca orchestration run-stop` — Stop the active coordinator run. Syntax: ``orca orchestration run-stop [--json]``.
- `orca orchestration send` — Send an inter-agent message. Syntax: ``orca orchestration send --to <handle> --subject <text> [--from <handle>] [--body <text>] [--type <type>] [--priority <level>] [--thread-id <id>] [--payload <json>] [--task-id <id>] [--dispatch-id <id>] [--files-modified <csv>] [--report-path <path>] [--phase <text>] [--json]``.
- `orca orchestration task-create` — Create an orchestration task. Syntax: ``orca orchestration task-create --spec <text> [--task-title <text>] [--display-name <text>] [--deps <json_array>] [--parent <task_id>] [--json]``.
- `orca orchestration task-list` — List orchestration tasks. Syntax: ``orca orchestration task-list [--status <status>] [--ready] [--brief] [--json]``.
- `orca orchestration task-update` — Update a task status. Syntax: ``orca orchestration task-update --id <task_id> --status <status> [--result <json>] [--json]``.

### `pdf`

- `orca pdf` — Export the active browser tab as PDF. Syntax: ``orca pdf [--worktree <selector>] [--json]``.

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

- `orca skills get` — Print a version-matched skill guide as Markdown. Syntax: ``orca skills get <topic> [--full] [--json]``. Aliases: `orca skills show`.
- `orca skills list` — List version-matched skill guides bundled with this Orca CLI. Syntax: ``orca skills list [--json]``.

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

- `orca terminal close` — Close a terminal pane/session, or its whole tab with --tab. Syntax: ``orca terminal close [--terminal <handle>] [--tab] [--json]``.
- `orca terminal create` — Create a terminal session in the current worktree. Syntax: ``orca terminal create [--worktree <selector>] [--title <name>] [--command <text>] [--focus] [--json]``.
- `orca terminal list` — List live Orca-managed terminals. Syntax: ``orca terminal list [--worktree <selector>] [--limit <n>] [--json]``.
- `orca terminal read` — Read bounded terminal output. Syntax: ``orca terminal read [--terminal <handle>] [--cursor <n>] [--limit <n>] [--json]``.
- `orca terminal rename` — Set or clear the title of a terminal tab. Syntax: ``orca terminal rename [--terminal <handle>] [--title <text>] [--json]``.
- `orca terminal send` — Send input to a live terminal. Syntax: ``orca terminal send [--terminal <handle>] [--text <text>] [--enter] [--interrupt] [--json]``.
- `orca terminal show` — Show terminal metadata and preview. Syntax: ``orca terminal show [--terminal <handle>] [--json]``.
- `orca terminal split` — Split an existing terminal pane. Syntax: ``orca terminal split [--terminal <handle>] [--direction horizontal|vertical] [--command <text>] [--json]``.
- `orca terminal stop` — Stop terminals for a worktree. Syntax: ``orca terminal stop --worktree <selector> [--json]``.
- `orca terminal switch` — Switch to a terminal tab in the UI. Syntax: ``orca terminal switch [--terminal <handle>] [--json]``. Aliases: `orca terminal focus`.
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
- `orca worktree rm` — Remove a worktree from Orca and git. Syntax: ``orca worktree rm --worktree <selector> [--force] [--run-hooks] [--json]``. Aliases: `orca worktree remove`, `orca worktree delete`.
- `orca worktree set` — Update Orca metadata for a worktree. Syntax: ``orca worktree set --worktree <selector> [--display-name <name>] [--issue <number|null>] [--linear-issue <identifier-or-url|null>] [--comment <text>] [--workspace-status <id>] [--parent-worktree <selector>|--no-parent] [--json]``.
- `orca worktree show` — Show one worktree. Syntax: ``orca worktree show --worktree <selector> [--json]``.
