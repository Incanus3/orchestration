# Orca orchestration restart and retry v1

**Status:** Complete  
**Run:** 2026-07-23  
**Issue:** `orch-validate-orca-orchestration-restart-hal`  
**Build:** Orca 1.4.152, commit
[`ea2d3e0`](https://github.com/stablyai/orca/commit/ea2d3e05d664ab21ba35b5272004398daf2884cd)

## Question

Do Orca orchestration messages, tasks, decision gates, and dispatches survive a complete runtime
restart, does a re-listed worker retain authority to complete its persisted dispatch, and can a
superseded task/dispatch pair complete an active retry?

## Method

The official Orca `v1.4.152` source was shallow-cloned and built in a disposable `/tmp` directory.
A headless Electron test runtime used an isolated user-data profile and the repository's seeded E2E
Git fixture. The installed production runtime and its orchestration database were not changed.

The experiment created one coordinator shell and two disposable worker shells, then used the
build-matched `orca-dev orchestration` CLI to:

1. create an unread status message, an active task and dispatch, and a separate task with a pending
   decision gate;
2. record the exact object IDs and runtime ID;
3. close and relaunch Electron against the same isolated profile;
4. verify the old worker handle failed with `terminal_handle_stale`, re-list the exact worktree, and
   compare the persisted objects;
5. send `worker_done` from the re-listed worker with the original task and dispatch IDs;
6. create another task and dispatch, manually return the task to `ready`, and dispatch it to the
   second worker;
7. send `worker_done` for the superseded pair, verify the replacement remained active, then complete
   the replacement; and
8. read the disposable orchestration database to inspect both dispatch rows after completion.

The final E2E run passed. Three focused upstream test files covering the orchestration database,
lifecycle reconciliation, and orchestration RPC methods also passed.

## Results

The runtime ID changed from `9b7e4613-3010-401d-8c4c-17a73f61e37b` to
`68b2e1e0-44d4-4e1d-b548-60b0bd3d1859`.

The same message, task, gate, and dispatch IDs were returned before and after restart:

| Object | Stable ID | State after restart |
| --- | --- | --- |
| Message | `msg_28f6f15feac7` | unread status message retained |
| Task | `task_47e77326d1e7` | `dispatched` |
| Gate | `gate_b8369e1b0a2e` | `pending`; owning task remained `blocked` |
| Dispatch | `ctx_9508419f94de` | `dispatched` with the original assignee pane key |

Before exact-worktree discovery, the pre-restart worker handle returned `terminal_handle_stale`.
After `terminal list`, one send through the re-listed worker produced the expected terminal marker,
and its `worker_done` completed the original task and dispatch. As in the earlier handle-recovery
experiment, the opaque handle string need not change for the route to have been reminted.

For the controlled retry, the first pair was `task_409201437fd4` /
`ctx_8d486642b6d3`; the replacement dispatch was `ctx_8b71bbcd64b2`. A late `worker_done` carrying
the first pair did not complete the task: it remained `dispatched` to the replacement. The
replacement worker's matching `worker_done` then completed the task.

The manual retry override exposed residual ambiguity. Direct final database evidence showed:

- the superseded `ctx_8d486642b6d3` still marked `dispatched`; and
- the replacement `ctx_8b71bbcd64b2` marked `completed`.

The public `dispatch-show` command returned only the latest completed row, so it did not reveal the
older still-active row. The later [manual dispatch retry experiment](orca-manual-dispatch-retry-v1.md)
confirmed the same packaged-runtime issue on Orca 1.4.163 and records the known-issue guidance.

## Conclusion

For Orca 1.4.152 on this Linux development-build path:

- orchestration messages, tasks, pending gates, and active dispatches persist across a complete
  runtime restart;
- after restart, re-list the exact worktree and route once through the listed handle;
- lifecycle authority survives handle reissue because the original task/dispatch pair and pane
  identity remain valid;
- a superseded task/dispatch pair cannot complete the active replacement; and
- manually setting a dispatched task back to `ready` is not a safe general retry procedure because
  it leaves the older dispatch active and hidden from `dispatch-show`.

Use runtime-managed failure handling for retries. Do not use `task-update --status ready` to retry
an active dispatch until a packaged runtime passes the documented two-context scenario. If the safe
runtime-managed path is unavailable, stop and escalate rather than creating overlapping contexts or
resetting runtime-global orchestration state.

These results do not establish cross-platform behavior, a lexically different handle after restart,
or cleanup behavior for every runtime-managed failure source.
