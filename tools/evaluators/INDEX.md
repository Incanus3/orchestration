# Evaluators index

- [orca-cli-conformance.mjs](orca-cli-conformance.mjs) — Compare a built Orca checkout's machine-readable registry with parsed leaf help, group help, and root overview coverage; use after building a development CLI or checking discovery drift.

## Orca CLI conformance contract

- **Input:** Path to an Orca source checkout with locked dependencies installed and `out/cli`
  compiled.
- **Output:** JSON containing source identity, schema counts, parsed leaf and group failures, root
  omissions, and passthrough metadata.
- **Permissions:** Reads the checkout, runs only local discovery/help commands, creates and removes
  one isolated temporary config directory, and does not contact or mutate an Orca runtime.
- **Evidence:** Exit zero means every parsed leaf and group check passed; root omissions and
  passthrough entries are reported observations rather than automatic failures.
- **Failure:** Exit one reports schema, invocation, parsed-help, or group-help failure; exit two
  reports an invalid or unbuilt checkout.
- **Maintenance:** This repository owns the evaluator contract; update it when Orca changes the
  schema envelope, development wrapper, or help-safety semantics.
