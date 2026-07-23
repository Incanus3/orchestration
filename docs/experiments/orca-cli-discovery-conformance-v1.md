# Orca CLI discovery conformance v1

**Status:** Complete  
**Run:** 2026-07-23  
**Issue:** `orch-validate-orca-cli-conformance-bx8`  
**Build:** Orca 1.4.151-rc.1, commit
[`1648251`](https://github.com/stablyai/orca/commit/1648251fb82fed419bb52231177de91a2b45a185)

## Question

Does a current Orca development build keep machine-readable discovery, group help, and leaf help
aligned, and can an agent determine which `--help` probes are inert without accidentally launching a
passthrough command?

## Method

The official Orca repository was shallow-cloned into a disposable `/tmp` directory. Dependencies
were installed from the locked `pnpm` graph, and the CLI was compiled locally without running the
global `orca-dev` installer or starting a development desktop runtime.

The built checkout-local wrapper was then used to:

1. read `agent-context --json`;
2. invoke `--help` for every leaf whose schema `argumentMode` was `parsed`;
3. require exit zero, empty stderr, and exact schema heading, usage, and summary content;
4. set an intentionally unresolved `ORCA_ENVIRONMENT` during every invocation so any unexpected
   runtime lookup would fail;
5. compare each command group with every schema leaf beneath it;
6. compare the curated root overview with every schema leaf; and
7. inspect passthrough metadata and handler tests without invoking the wrapped executable.

The focused upstream test suites covered discovery, CLI dispatch and root help, skills help, and the
`claude-teams` handler.

The exact registry/help comparison is preserved as
[`tools/evaluators/orca-cli-conformance.mjs`](../../tools/evaluators/orca-cli-conformance.mjs).
After installing the checkout's locked dependencies and building `out/cli`, reproduce the evidence
from this repository with:

```text
node tools/evaluators/orca-cli-conformance.mjs <built-orca-checkout>
```

The focused source tests were run with:

```text
pnpm exec vitest run --config config/vitest.config.ts \
  src/cli/agent-context.test.ts src/cli/index.test.ts \
  src/cli/skills.test.ts src/cli/handlers/core.test.ts
```

## Results

| Check | Result |
| --- | --- |
| Schema | Version 1; 206 leaves |
| Argument modes | 205 parsed; 1 passthrough |
| Parsed leaf help | 205/205 passed |
| Group help | 24/24 groups contained every schema leaf beneath them |
| Focused upstream tests | 171/171 passed across four files |
| Root overview | 53/206 schema paths were not named literally |
| Passthrough surface | Only `claude-teams` |

The root overview is a curated entrypoint rather than a complete registry. Its 53 unnamed leaves
include intentionally progressive detail such as Linear subcommands, but also the previously
identified operational omissions:

- `orchestration ask`;
- `emulator ax`;
- `emulator devices`;
- `emulator install`;
- `emulator launch`;
- `emulator logcat`;
- `emulator permissions`; and
- `emulator shutdown`.

The other unnamed paths were `agent hooks off`, `agent hooks on`, `agent hooks status`, `capture
start`, `capture stop`, `claude-teams`, `console`, `cookie delete`, `cookie get`, `cookie set`,
`full-screenshot`, `geolocation`, `intercept disable`, `intercept enable`, `intercept list`, all 27
Linear leaf paths, `network`, `pdf`, and `select-all`.

## Passthrough contract

`argumentMode` is the authoritative help-safety discriminator:

- `parsed` means Orca intercepts `--help` before validation, runtime lookup, or handler dispatch;
- `passthrough` means Orca does not claim `--help` or any other trailing flag, so callers must not
  probe it as an inert Orca help surface;
- passthrough entries expose an empty `flags` array and must carry sufficient `usage` and `notes` in
  `agent-context` for discovery without execution.

The development build satisfies this contract for `claude-teams`. Its schema reports
`argumentMode: "passthrough"`, an empty flag list, passthrough usage, and notes stating that all
following arguments go to Claude Code and that the command starts an Agent Teams session. Source
dispatch routes `claude-teams` before Orca's parsed-help path, and upstream tests verify arbitrary
argument forwarding. Therefore `orca claude-teams --help` is a request to launch the wrapped command
with `--help`, not a safe Orca help query.

## Conclusion

The development build is internally conformant across machine-readable discovery, group help, and
all parsed leaf help. No parsed help probe contacted the runtime or failed under the unresolved
runtime selector.

Root help is not a completeness contract and should remain an orientation surface. Automation must
use `agent-context` for inventory and use `argumentMode` to gate help probes. The root overview
should still mention high-value commands whose omission can misroute an operator, particularly
`orchestration ask`, and should describe the emulator as cross-platform or direct readers to the
build-matched emulator guides.

No production Orca workspace, runtime object, launcher, terminal, agent, browser tab, emulator, or
external system was changed by this experiment.
