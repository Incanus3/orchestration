# Source map

## Reviewed foundation sources

- `~/Notes/Pocitace/AI/Loop engineering.md` — Working synthesis of discovery, handoff, verification, persistence, scheduling, autonomy, failure modes, and candidate first loops; primary conceptual source for the initial operating model.
- `~/Projects/elixir/taskman/docs/product/mvp-spec.md` — Authoritative current Taskman product role and behavior.
- `~/Projects/elixir/taskman/docs/product/domain.md` — Authoritative Taskman domain vocabulary and human-controlled lifecycle.
- `~/Projects/elixir/taskman/docs/product/agent-sessions.md` — Superseded historical Agent Session
  workflow; use the current roadmap and product specification for the deferred integration boundary.
- `~/Projects/elixir/taskman/docs/planning/roadmap.md`, `docs/product/mvp-spec.md`,
  `priv/taskman_cli_skill/SKILL.md`, `lib/taskman/cli/registry.ex`, and
  `lib/taskman_web/router.ex` — Current Taskman direction and source interface, reviewed
  2026-09-30 at main base `63b1b297`, including `e7a9e301` blocking links and global ID/title search;
  synthesized in the
  [Taskman and `br` capability map](taskman-br-capability-map.md).
- Taskman source registry, handlers, bundled skill, API controllers, focused tests, and product
  contracts, plus checkout-local and PATH 0.2.0 executable help — Source supports blocking, Done
  confirmation, and global search. Both executables were rebuilt and reinstalled on 2026-09-30,
  verified byte identical, and checked for those commands and options. The installed skill was
  refreshed from the source bundle and verified identical through the agent projections.
- `br` 0.7.0 `capabilities --format json`, `robot-docs guide`, schema and leaf help — Installed
  command contracts, safe entry points, and machine-output behavior, reviewed 2026-09-26 and
  synthesized in the [capability map](taskman-br-capability-map.md).
- `br` 0.7.3 version metadata and `comments`, `dep`, `ready`, `update`, `delete`, `audit log`, and
  `search` help — 2026-09-30 spot checks;
  the detailed comparison and disposable behavior evidence retain the dated 0.7.0 baseline.
- Orca 1.4.150 `agent-context` schema version 1, all 206 installed help surfaces, build-matched
  `orca-cli` and `orchestration` guides, read-only runtime/error probes, and the official
  [CLI reference](https://www.onorca.dev/docs/cli/reference),
  [orchestration guide](https://www.onorca.dev/docs/cli/orchestration), and related product
  documentation reviewed on 2026-07-23 — Current command, agent-session, and coordination evidence;
  synthesized in [the Orca CLI capability map](orca-capability-map.md).
- Orca 1.4.151-rc.1 source commit
  [`1648251`](https://github.com/stablyai/orca/commit/1648251fb82fed419bb52231177de91a2b45a185),
  its locked development build, all 205 parsed leaf-help surfaces, 24 group-help surfaces, and
  focused upstream CLI tests reviewed on 2026-07-23 — Disposable-build evidence for
  [CLI discovery conformance](../experiments/orca-cli-discovery-conformance-v1.md).
- `~/.agents/README.md` and `skillset --help` — Current `skillset` lifecycle, projection model, and safety behavior.
- `~/.agents/docs/guides/skillset-comparison.md` — Existing qualitative comparison of the Obra, Osmani, and Pocock collections.

## Reviewed supporting sources

- `~/Notes/Pocitace/AI/tools/beads-skill-configuration-conversation.md` — Historical
  conversation reviewed on 2026-07-31 for the intent to surface ready work while preserving the
  operator's choice of what to start; not evidence of current configuration or installed `br`
  behavior.

## Notes promotion inventory

The 11 Markdown files under `~/Notes/Pocitace/AI` were screened for promotion candidates on
2026-07-24. Screening identifies possible evidence; it does not fact-check a note or promote its
claims. Only sources listed under reviewed foundation sources above may ground current guidance
without another review.

### Priority review candidates

- `~/Notes/Pocitace/AI/Agent Client Protocol (ACP).md` — Substantive synthesis with links to the ACP
  specification and Auggie documentation; review it against current primary sources when
  re-evaluating the Auggie ACP agent-backend direction. Protocol and product capabilities remain
  volatile.
- `~/Notes/Pocitace/AI/Resources.md` — Broad collection whose sections on AI-native engineering,
  agent loops, and multi-agent orchestration contain candidate evidence about intent, verification,
  delegation, issue-driven orchestration, and stop rules. Review the linked primary or authoritative
  sources selectively when a concrete workflow decision needs them; do not review or promote the
  collection wholesale.

### Context-dependent intake sources

- `~/Notes/Pocitace/AI/tools/Skills.md` — Candidate skill collections and a historical installed-skill
  snapshot; use for gap-driven skill evaluation, while live `skillset` state and the Agents
  repository remain authoritative.
- `~/Notes/Pocitace/AI/tools/Coding agents.md` — Broad, partly subjective catalog of agent clients,
  runtimes, and orchestration interfaces; use to seed a bounded comparison, then verify current
  product behavior and pricing.
- `~/Notes/Pocitace/AI/tools/Ralph-tui.md` — Environment-specific setup notes for a Beads-backed agent
  loop; use only when comparing that execution model with the current Orca and `br` workflow, and
  re-check every command before use.
- `~/Notes/Pocitace/AI/tools/Main.md` — Short catalog of candidate AI services and tools; use only as
  an intake list.
- `~/Notes/Pocitace/AI/tools/Beads.md` — Collected Beads references; use for historical context and
  source links, while current `br` machine-readable help governs installed behavior.

### Deferred sources

- `~/Notes/Pocitace/AI/tools/OpenClaw.md` — Hosting, tool, model, benchmark, and pricing notes with
  high volatility and no current repository decision to inform; leave unreviewed until an explicit
  OpenClaw evaluation is selected.
- `~/Notes/Pocitace/AI/tools/For office work.md` — Unannotated product link list with no current
  workflow decision to inform; leave unreviewed.

## Source discipline

Tool capabilities can change. Re-check installed machine-readable help before designing an integration.
Product documents are authoritative for intended Taskman behavior but not proof that a feature is
already implemented. Notes sources may contain unreviewed links and should be labeled accordingly.

When research changes a canonical claim, update the relevant system document and record a decision
if the operating boundary changes.
