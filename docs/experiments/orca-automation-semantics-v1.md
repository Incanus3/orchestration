# Orca automation semantics v1

**Status:** Complete  
**Run:** 2026-08-01  
**Issue:** `orch-validate-orca-automation-semantics-uzb`  
**Build:** Orca 1.4.162 on Linux

## Question

How do disabled-first setup, scheduled prechecks, existing-workspace session reuse, fresh-session
fallback, missed-run grace, and manual rerun history behave in the installed Orca runtime?

## Sources and safety boundary

The experiment used the installed `agent-context --json` schema, the build-matched `orca-cli` guide,
and the official [scheduled automations documentation](https://www.onorca.dev/docs/cli/automations).

All runs targeted a disposable Orca worktree created from this repository with setup hooks skipped.
The automation prompt required one exact response and prohibited commands or file changes. Prechecks
used only shell exit codes. The production runtime was not restarted because other workspaces were
active.

## Method

1. Confirm that the runtime was ready and contained no automations.
2. Create an existing-workspace automation with `--disabled`, `--reuse-session`, a one-minute
   missed-run grace, and a precheck that exited 17.
3. Inspect the stored automation, then invoke one manual run while it remained disabled.
4. Change the schedule to the next minute and enable it separately so the failing precheck ran
   through the scheduler.
5. Change the precheck to exit zero and invoke another manual run while the first automation
   terminal remained live.
6. Close that automation tab and invoke one more manual run.
7. Compare run numbers, triggers, statuses, terminal session IDs, PTY IDs, precheck evidence, and
   output snapshots.
8. Confirm that the disposable worktree remained clean, remove the automation and its run history,
   remove the disposable worktree, and re-list both collections.

## Results

| Check | Observed result |
| --- | --- |
| Disabled-first creation | The stored automation reported `enabled: false`; enablement was a separate successful edit. No scheduled occurrence became due before enablement. |
| Manual run while disabled | Run 1 completed and launched Codex even though the automation was disabled. |
| Manual-run precheck | Run 1 had `precheckResult: null`; the configured failing precheck was not executed. |
| Scheduled precheck | Run 2 recorded `skipped_precheck`, exit code 17, no dispatch, and no terminal session. |
| Within-grace scheduling | Run 2 was scheduled for 09:26:00 CEST and started about 40 seconds later with a one-minute `run_once_within_grace` policy. |
| Grace lower bound | `--missed-run-grace-minutes 0` was rejected because the flag requires a positive integer. |
| Live-session reuse | Runs 1 and 3 shared the same terminal session ID and PTY ID. |
| Fresh-session fallback | After the reused automation tab was closed, run 4 completed with a new terminal session ID and PTY ID. |
| Rerun evidence | Each manual invocation created a distinct numbered run with trigger `manual`, terminal evidence, and its own output snapshot. |
| Cleanup | `automations list` returned no entries after removal, and the repository's worktree list no longer contained the disposable worktree. |

The manual runs each returned the exact requested marker and made no repository changes.

## Conclusion

On Orca 1.4.162, an explicit manual `automations run` executed while the automation was disabled.
Manual runs also bypassed the configured precheck, while the scheduled run executed it and recorded
the failure as a skip. An operator must therefore treat manual execution as a separate gate and must
not rely on either `--disabled` or a precheck to make a manual run inert. This trial did not
independently test a scheduled occurrence becoming due while the automation remained disabled.

For an existing-workspace automation, `--reuse-session` reused the previous live automation terminal.
When that terminal was no longer available, the next run created a fresh terminal and completed
normally. Run history retained distinct evidence for every manual invocation and for the scheduled
precheck skip until the automation was removed.

The delayed scheduled run establishes execution within a configured one-minute grace window and the
CLI establishes that the grace must be a positive integer. This trial did not establish behavior
after runtime downtime or outside the grace window because restarting the shared runtime would have
interrupted unrelated active work.
