# Handoff and resume mechanism

**Status:** Active  
**Updated:** 2026-07-22  
**Resume:** `$resume handoff-system`

## Objective

Finish the accepted workstream-scoped mechanism so `$handoff [slug]`, `$status [slug]`, and
`$resume [slug]` can pause, inspect, and continue agent work without duplicating durable knowledge or
task state.

## Durable references

- [Decision 0004](../decisions/0004-workstream-handoffs.md) owns the accepted structure and rationale.
- [Session handoff workflow](../workflows/session-handoffs.md) owns naming, content, resolution, and cleanup behavior.
- `orch-implement-handoff-resume-j4i` tracks the remaining implementation and validation work.
- The existing implementation baseline is
  `~/.agents/skillsets/personal/skills/handoff/SKILL.md`; no `status` or `resume` skill exists there yet.

## Current checkpoint

- Jakub accepted `docs/handoffs/` with one file per workstream and an active index.
- The workstream slug is the public identity: prefer `$handoff taskman-cli`, `$status taskman-cli`,
  and `$resume taskman-cli`; users do not supply `docs/handoffs/` or `.md`.
- `$status` uses the same zero/one/many selection rules as `$resume`, reports the recorded objective,
  checkpoint, next steps, blockers, and prerequisites, and does not continue the workstream.
- Bare-command behavior, operational-versus-durable boundaries, and deletion-on-completion are
  documented in the workflow.
- Repository guidance, indexes, persistence routing, and the session experiment now include handoffs.
- The global skills under `~/.agents` have not been changed.

## Next actions

1. Obtain explicit authorization to modify `~/.agents` for implementation.
2. Update the personal `handoff` skill to follow decision 0004 and the workflow.
3. Create the complementary manually invoked `status` and `resume` skills.
4. Test named create/update/status/resume, bare zero/one/many resolution, status formatting,
   stale-state refresh during resume, and cleanup.
5. Record evidence in the `br` issue and experiment, then delete this handoff if the workstream is complete.

## Constraints and cautions

- Do not copy durable specifications, decisions, issue content, or full logs into handoffs.
- Do not infer that stored task, workspace, or version-control state remains current during resume.
- Do not modify `~/.agents` without an explicit implementation request.
- No implementation attempt has failed yet; remaining work is intentionally gated on scope authorization.
