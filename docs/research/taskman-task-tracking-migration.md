# Taskman task-tracking migration

**Recorded:** 2026-10-25
**Status:** Migration and instruction cutovers completed; existing follow-up Tasks retain their own scope.
**Scope:** Taskman, Qwazar, and Orchestration repository task tracking; this is dated evidence, not a live queue.

## Outcome and authority

The operator approved migration of all three repositories. Imports were verified before repository
bindings were created; linked Git worktrees inherited their clone's binding. Taskman and
Orchestration use one backend, while Qwazar uses a separate backend. Endpoints, host selections,
Project IDs, and credentials remain in protected local configuration.

[Decision 0009](../decisions/0009-registered-repository-task-tracking.md) owns routing, assignment,
and operator gates. The [Taskman profile](../systems/taskman.md) owns supported interfaces and
identity resolution. The source archives remain unchanged and read-only; import did not accept
unfinished work, close excluded records, authorize implementation, or establish two-way synchronization.
ClickUp remains authoritative for its original source records.

## Verified migration inventory

| Owning repository | Imported records and initial states | Recorded destination after requested adjustments |
| --- | --- | --- |
| Taskman | 14 Tasks: 6 Pending, 7 Icebox, 1 In Progress | 14 Tasks in Product, Operations, Testing & CI, and Repository maintenance; List counts 1/6/5/2 |
| Qwazar | 82 Tasks: 33 Beads and 49 assigned B2 ClickUp records; 44 Icebox, 21 Pending, 17 In Progress | 84 Tasks after two separately requested additions; 19 Lists and 15 parent links |
| Orchestration | One open source record; 18 closed records retained only in the 19-record archive | Two root Tasks, no Lists, after adding workflow evaluation and transferring overlap review to Qwazar |

Full titles, descriptions, priorities, statuses, locations, source notes, acceptance/design fields,
external references, and applicable relationships were read back against protected plans. Taskman
source Open/Deferred/In Progress mapped to Pending/Icebox/In Progress; P1/P2/P3 mapped to
High/Medium/Low. Historical comments retained attribution and timestamps. Its imported relationships
pointed to closed, excluded work and remained historical references rather than new live blockers.

Qwazar preserved ClickUp assignment, checklist, tags, phase, original deadlines, and references to
excluded parents/prerequisites. Original deadlines were not imposed as new Taskman due dates.
Done and QA-owned In Verification records were excluded from the B2 import. Icebox location and
explicitly parked continuations remained Icebox, even when another source status suggested readiness.
The final source refresh returned the same 49 selected ClickUp records. Forty assigned records in
other spaces were reviewed separately; only the operator-selected CSOB Entra SSO scope was added.

Core groups shared product logic; Client groups backend-specific domain and UI work. Implementation
responsibility determines placement, rather than the client name or originating space. Testing & CI
belongs under Core or its owning client. Eight Tasks were moved accordingly and the superseded empty
root List was removed only after moves and locked emptiness checks; all other Task fields were unchanged.
Parentage remains independent of List placement. No similar-looking source records were automatically
merged: QStore propagation was linked to the delivered dependency-chain initiative for review, and
cross-machine deletion propagation became a child of the broader soft-delete Task. Remaining overlaps
belong to Qwazar's review Task rather than a second inventory here. The closed `qwz-xn6e` reference
is historical ranking evidence, not approval of unfinished fixture-performance specification work;
that workstream and its artifacts were preserved.

## Qualified source references

Task IDs below are relative to the named owning repository's registered Project. Resolve its valid
binding, inspect that exact Task, and require its exact source marker before accepting the identity;
missing or conflicting markers must not be resolved by guessing another backend or Project. This
accepted rule is canonical in decision 0009 and the Taskman profile.

For Taskman's imported Tasks, the required marker is `Source: taskman/br/<source-id>`:

| Source ID | Taskman Task |
| --- | ---: |
| `tas-e2tm` | 31 |
| `tas-bbry` | 32 |
| `tas-7ncz` | 33 |
| `tas-sidn` | 34 |
| `tas-hmrr` | 35 |
| `tas-jady` | 36 |
| `tas-lny6.4.7` | 37 |
| `tas-n9pb` | 38 |
| `tas-4m2w` | 39 |
| `tas-i5t` | 40 |
| `tas-29kw` | 41 |
| `tas-upgrade-alpine-ci-fixed-otp-mt1` | 42 |
| `tas-y0l8` | 43 |
| `tas-lx0f` | 44 |

| Owning repository and Task | Required exact marker | Continuing responsibility |
| --- | --- | --- |
| Orchestration 45 | `Source: orchestration/br/orch-5ai` | Separate compaction-reminder verification workstream; original source remains open |
| Orchestration 46 | `Source: orchestration/follow-up/registered-tracker-dogfood` | Observe actual pickup-to-review use, discovery, ownership coordination, and outage behavior |
| Qwazar 83 | `Source: qwazar/clickup/86cahyu9v/entra-sso` | Operator-defined CSOB Entra SSO scope from a time-reporting umbrella, not the entire umbrella |
| Qwazar 84 | `Source: orchestration/follow-up/qwazar-source-reconciliation` | Review imported overlaps and remaining acceptance scope; current ownership is Qwazar |

Qwazar's complete 82-record import mapping remains in its indexed `docs/handoffs/taskman-cutover.md`
and protected migration receipts. Task 84 was copied and fully read back before source Orchestration
Task 47 was deleted. Scope, Pending state, unset priority, and description were preserved with the
ownership paragraph corrected; the source had no comments, children, or blocking links. No duplicate
writable task or cross-backend blocker relationship remains.

## Source custody and dispositions

Protected migration state retains source/history snapshots, import plans, mappings, progress,
verified final inventories, and transfer/deletion receipts under these relative custody names:

| Custody directory | Source-preservation evidence |
| --- | --- |
| `migrations/taskman-br-2026-10-25` | 355 source records retained unchanged; archive SHA-256 `c109cf285c4a3ceafaffd3ea067428adaddfcbbd4be7682ad50a86cb6987e0d1`; 14 selected full source records in `source.json` |
| `migrations/qwazar-br-clickup-2026-10-25` | Archive SHA-256 `bc7aa1752c146952da2c803805711b879311b7e3745e02ecd924d8e301f2b087`; full 82-record mapping retained privately |
| `migrations/orchestration-br-2026-10-25` | Archive SHA-256 `ae03f7b8d3ecc68e692b12fa6bf79374fa365dfadf6ae7f927a9bb858a9737ea`; root inventories and transfer receipts |

Taskman excluded `tas-en2g` because its hosted-access fix and fresh CI were delivered
([PR 27](https://github.com/Incanus3/taskman/pull/27), [CI at f882deb7](https://github.com/Incanus3/taskman/actions/runs/38891897612));
`tas-b7kd` was superseded by accepted provisioning/consolidation recorded in `tas-561x` and `tas-lny6`;
`tas-cs2i` was a transitional archive-repair utility. None was closed or deleted by migration.
Taskman Task 43 retains unresolved export/publication/history privacy work; its source description is
historical, and freezing the archive does not sanitize private paths, creators, or inherited history.
Taskman Task 35 remains the existing off-host-backup work for the hosted Taskman service. Neither
privacy nor broader backup/recovery readiness was accepted by this migration. Private WAL-index
recovery and quarantine artifacts remain retained. The old Qwazar workspaces `qwazar2` and `qwazar3` were excluded as separate operator cleanup.
They share the primary Jujutsu repository; inspection stopped on stale working-copy state, so
uniqueness/uncommitted-work checks remain incomplete. No cleanup or stale-state repair was performed.

The operator separately removed Taskman Demo, Launch Planning, and Lab Notes: 30 Tasks, seven Lists,
and one comment, with no blocker links to retained work. Protected before-images, locked row checks,
and transactional deletion receipts are under `migrations/personal-demo-project-cleanup-2026-10-25`
and native operator storage. Before/after comparisons confirmed retained Taskman and Orchestration
content unchanged. No account, credential, host configuration, or application release was changed.

## Verification and delivery limits

Maker and independent verifier reproduced 27 focused onboarding, bundled-skill, and installer tests;
three built-executable tests also passed: 30 distinct tests, not a sum of repeated runs. The installed
binary matched the generated escript, skill projections matched the bundle, four generic skills
validated, and `skillset doctor` passed. Source-marker routing, full imports, bound queries from
Taskman's three and Qwazar's four Git worktrees, archive preservation, adjusted hierarchy, transfer,
and retained-content parity were independently verified. Orchestration has no linked Git worktrees.

Full Taskman `mix precommit` compiled but stopped before tests because PostgreSQL refused connection;
no native deployment or recovery acceptance ran. These limits concern Taskman application checks,
not a requirement to start its application to verify Orchestration documentation.

Backend design transfer `775706b6` preceded feature delivery at `f882deb7`; the former did not authorize
implementation or migration. Taskman's tracking change remains local on `registered-repository-tracking`
(`f1138a58`), independently based on delivered main and separate from operations work. Qwazar's
`taskman-tracking-cutover` commits `85c4636d` and `273e94a8` remain local. Neither branch was pushed
or landed by this migration. Global agent guidance and manual workflow skills were updated and their
projections verified, but their owning repositories' changes remain local; this Orchestration closeout
does not publish changes in those repositories. Current follow-up state belongs to the Tasks above,
not this dated record.
