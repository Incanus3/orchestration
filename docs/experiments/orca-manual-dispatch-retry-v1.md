# Orca manual dispatch retry v1

**Status:** Known issue confirmed on installed Orca 1.4.163; local fix retained as design evidence\
**Run:** 2026-07-23  
**Revalidated:** 2026-08-04\
**Issue:** `orch-fru`  
**Source:** Orca commit `8a23618310968bd3ab7ad37db89929414910d690`

## Question

What is the smallest manual retry contract that cannot leave overlapping active dispatch contexts,
still honors the existing three-failure circuit breaker, and exposes enough public history to
diagnose inherited recovery state?

## Prior reproduction

The completed [restart and retry experiment](orca-orchestration-restart-retry-v1.md) reproduced the
defect against a disposable Orca 1.4.152 runtime. Returning a dispatched task to `ready`, dispatching
it again, and completing the replacement left the older context marked `dispatched`.
`dispatch-show` returned only the newer row.

## Alternatives

- Reject `task-update --status ready` while a dispatch is active. This prevents overlap but removes
  the only existing manual retry signal.
- Add a new fail or retry command. This is explicit but expands the CLI and RPC surface before the
  existing failure semantics have proved insufficient.
- Treat `task-update --status ready` as a retry request that atomically fails the active context.
  This reuses the current failed-state history and circuit-breaker model.

The local patch implements the third option.

## Contract under test

- `task-update --status ready` fails the newest active dispatch and reopens the task in one SQLite
  transaction.
- A manual retry increments the existing per-task failure count. The third retry circuit-breaks the
  task, and later `ready` updates cannot reopen it.
- If legacy data contains more than one active context, completion marks the newest context
  completed and retires older active rows as failed with the replacement dispatch ID.
- `dispatch-show` preserves the existing `dispatch` field and adds a newest-first `dispatches`
  history. Human-readable output prints the same ordering.
- A new CLI falls back to the legacy latest-only response when connected to an older runtime.

## Verification

The source patch passed:

- 226 tests across five focused orchestration database, RPC, and CLI files;
- Node and CLI typechecks;
- focused `oxlint`;
- the max-lines ratchet with no new bypasses;
- bundled orchestration-guide generation verification; and
- `git diff --check`.

An independent verifier found two gaps in the first implementation: circuit-broken tasks could be
manually reopened, and the CLI assumed the new history field existed on older runtimes. Both were
repaired and covered by regression tests.

## Packaged-runtime revalidation

The two-context scenario was rerun against the installed Orca 1.4.163 runtime in disposable Run
`run_6f0bf2b296e3`, using task `task_1add42fed411` and two temporary shell terminals.

The defect remained:

- the first dispatch, `ctx_07cc9c0fccc9`, was created normally;
- `task-update --status ready` accepted the transition but left that dispatch marked `dispatched`;
- replacement dispatch `ctx_9a26bb28296f` completed through a valid `worker_done`, and the task became
  `completed`;
- public `dispatch-show` returned only the replacement in its legacy `dispatch` field, with no
  history field exposing the superseded context; and
- a read-only query of the runtime database confirmed the first row remained `dispatched` while the
  replacement row was `completed`.

This revalidation used the production runtime's ordinary Run contract and did not install or execute
the local patched checkout.

## Conclusion and limits

Atomic retirement through the existing failed-state model is the smallest coherent contract. It
keeps retry accounting, stale `worker_done` rejection, and operator recovery evidence aligned
without adding a new command or dispatch status.

The source implementation demonstrates a coherent fix, but installed Orca 1.4.163 still has the
unsafe manual-retry behavior. The local patch is not planned for upstream publication; retain it as
design and regression evidence while treating the packaged behavior as a known issue.

Revalidate after an installed Orca upgrade that changes orchestration behavior, or during a future
Orca system-profile review while the issue remains open. Until a packaged runtime passes this exact
two-context scenario, current operating guidance must not recommend `task-update --status ready` as
a manual retry path.
