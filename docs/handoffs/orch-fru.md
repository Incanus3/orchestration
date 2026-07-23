# Orca manual dispatch retry cleanup

**Status:** Blocked  
**Updated:** 2026-07-24  
**Resume:** `$resume orch-fru`  
**Resume environment:** Operator's work laptop only  

## Objective

Promote and package-validate the locally completed Orca fix so manual dispatch retries atomically
retire prior contexts and expose recoverable dispatch history.

## Durable references

- `br` issue `orch-fru`
- [Manual dispatch retry experiment](../experiments/orca-manual-dispatch-retry-v1.md)
- [Orca system profile](../systems/orca.md)
- Local Orca branch `fix/manual-dispatch-retry-cleanup`, commit `4201cfe`, in
  `~/Projects/ai/orca`

## Checkpoint

The current-upstream patch, focused regression coverage, CLI compatibility fallback, and
version-matched guide update are committed locally. The independent verifier accepted the repaired
artifact. The Orca checkout is registered as workspace `orch-fru` and marked in review. Nothing has
been pushed, and the installed 1.4.152 runtime remains unchanged.

## Next actions

1. Obtain the operator's upstream target and authorization, then push or open the review through the
   chosen fork or remote.
2. Build the reviewed branch and rerun the disposable two-context runtime scenario.
3. Update the experiment and system profile with packaged-build evidence, then close `orch-fru` and
   remove this handoff.

## Blocker and constraints

The validated checkout, branch, commit, and matching Orca workspace exist only on the operator's
work laptop. Do not attempt to resume or reconstruct this workstream on another machine. External
branch publication and review creation require an operator decision about the target remote. Do not
describe the installed runtime as fixed before the packaged-runtime check passes. Preserve the
legacy `dispatch` response field and mixed-version CLI fallback.
