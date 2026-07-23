# Orca agent handle recovery v1

**Status:** Complete  
**Run:** 2026-07-23  
**Issue:** `orch-validate-orca-agent-handle-recovery-uu8`  
**Build:** Orca 1.4.151-rc.1, commit
[`7ab6014`](https://github.com/stablyai/orca/commit/7ab601487c2e4c05b7067a5157e395300a0bdc0c)

## Question

How do agent-first worktree creation and same-worktree terminal creation expose their terminal
handles with and without configured default tabs, and what recovery sequence is safe after a
complete runtime restart?

## Method

The official Orca repository was shallow-cloned and built in a disposable `/tmp` directory. A
headless development runtime used a dedicated temporary `userData` profile, leaving the installed
production runtime and its active worktrees running.

Two local disposable Git repositories supplied the layout variants:

- the plain fixture had no `defaultTabs`;
- the configured fixture declared one inert `Observer` tab whose command remained alive without
  changing repository content.

For each relevant layout, the experiment:

1. created a new worktree with `worktree create --agent codex --prompt ...`;
2. recorded `result.agentTerminalHandle`, `result.startupTerminal.handle`, and the exact worktree ID;
3. listed the worktree terminals and verified a one-response marker;
4. created another Codex session in the same checkout with `terminal create`;
5. recorded its `result.terminal.handle` and verified a separate one-response marker;
6. stopped and restarted the headless runtime while retaining the disposable profile;
7. probed all four previously recorded agent handles before re-listing;
8. re-listed each exact worktree, probed the listed handles again, and sent one new marker through
   only the re-listed agent-first handle; and
9. inspected agent summaries for duplicate prompt or response delivery.

The configured-layout run used `--setup run`, which reported `defaultTabs.runCommands: true`.
An exploratory `--setup skip` control reported the same tab definition with `runCommands: false`,
so it was not used as the configured-layout result.

## Results

| Check | Plain layout | Configured layout |
| --- | --- | --- |
| Agent-first result | `agentTerminalHandle` present | `agentTerminalHandle` present |
| Legacy field | `startupTerminal.handle` present and equal | `startupTerminal.handle` present and equal |
| Terminals after agent-first create | One agent terminal | Agent terminal plus separate `Observer` terminal |
| Same-worktree create | Returned a distinct `terminal.handle` | Returned a distinct `terminal.handle` |
| Initial markers | One response per agent | One response per agent |

The runtime ID changed from `e3978b18-1e09-4b5b-a893-0ad2eea4bb74` to
`4535347a-2291-4ee1-8e54-874eb77678f9` across the controlled restart.

Immediately after restart, `terminal show` on every pre-restart agent handle failed with
`terminal_handle_stale`. Calling `terminal list` for each exact worktree then returned all expected
terminals. The returned opaque handle strings happened to be identical to their pre-restart values;
after the fresh list returned them, `terminal show` succeeded for those same strings. The validated
recovery sequence is therefore fresh exact-worktree discovery followed by use of the listed route;
it does not depend on receiving a lexically different handle.

One send through only the re-listed configured agent-first handle produced exactly one
`AFTER-RELIST-ONCE` prompt record and one matching assistant response. No send was attempted through
both the pre-list reference and the re-listed reference.

The worktree and agent summaries survived the restart, but `terminal read` began with an empty
cursor/tail for the freshly listed terminal. Runtime recovery should not assume retained terminal
output is available merely because the session and handle are usable.

The experiment did not include a no-list timing control or test every other read-only discovery
probe. It therefore does not establish that `terminal list` caused re-registration or is the only
operation after which the handle could become usable.

## Conclusion

For Orca 1.4.151-rc.1:

- prefer `result.agentTerminalHandle` for agent-first creation;
- accept `result.startupTerminal.handle` as the legacy fallback;
- use `result.terminal.handle` for same-worktree terminal creation;
- configured default tabs do not make the agent handle ambiguous when agent-first creation is used;
- after `terminal_handle_stale` or a runtime restart, run `terminal list` against the exact worktree
  and use only the handle returned by that fresh discovery, even when its string is unchanged; and
- send once through the freshly discovered route rather than retrying both references.

These are Linux development-build results from a headless isolated runtime. They do not establish
cross-version or cross-platform invariance, and they do not establish orchestration object
persistence or stale-dispatch authority.
