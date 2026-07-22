# Source map

## Reviewed foundation sources

- `~/Notes/Pocitace/AI/Loop engineering.md` — Working synthesis of discovery, handoff, verification, persistence, scheduling, autonomy, failure modes, and candidate first loops; primary conceptual source for the initial operating model.
- `~/Projects/elixir/taskman/docs/product/mvp-spec.md` — Authoritative current Taskman product role and behavior.
- `~/Projects/elixir/taskman/docs/product/domain.md` — Authoritative Taskman domain vocabulary and human-controlled lifecycle.
- `~/Projects/elixir/taskman/docs/product/agent-sessions.md` — Authoritative current boundary between Taskman and external agent runtimes.
- `~/Projects/elixir/taskman/docs/planning/roadmap.md` — Current Taskman maturity and delivery direction as of 2026-07-19.
- `br capabilities --format json` and `br robot-docs guide` — Current installed `br` contracts, safe entry points, and machine-output behavior.
- `orca agent-context --json`, runtime status, and current worktree state — Current Orca command surface and live capability evidence.
- `~/.agents/README.md` and `skillset --help` — Current `skillset` lifecycle, projection model, and safety behavior.
- `~/.agents/docs/guides/skillset-comparison.md` — Existing qualitative comparison of the Obra, Osmani, and Pocock collections.

## Candidate inventories inspected but not reviewed

- `~/Notes/Pocitace/AI/Resources.md` — Broad AI resource collection; use for candidate discovery, not as settled guidance.
- `~/Notes/Pocitace/AI/tools/Main.md` — Short catalog of candidate AI services and tools; use only as an intake list.
- `~/Notes/Pocitace/AI/tools/Beads.md` — Collected Beads references; use for historical context and source links, while current `br` machine-readable help governs installed behavior.

## Source discipline

Tool capabilities can change. Re-check installed machine-readable help before designing an integration.
Product documents are authoritative for intended Taskman behavior but not proof that a feature is
already implemented. Notes sources may contain unreviewed links and should be labeled accordingly.

When research changes a canonical claim, update the relevant system document and record a decision
if the operating boundary changes.
