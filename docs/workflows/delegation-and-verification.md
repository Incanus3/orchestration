# Delegation and verification

**Status:** Accepted current workflow

## Delegation test

Delegate when the work is bounded, independently useful, can be explained with a compact context
packet, and saves more time or attention than coordination will cost.

| Work shape | Default handling |
| --- | --- |
| Small, serial, or tightly coupled | Main agent performs it directly. |
| Independent read-only questions | Parallel agents may investigate and return cited findings. |
| Independent repository changes | Separate owners in isolated workspaces. |
| High-risk or consequential artifact | Maker plus independent verifier and human checkpoint. |
| Ambiguous priorities or intent | Human decides before delegation. |
| Irreversible or externally visible action | Human authorizes the exact action. |

## Handoff contract

Every delegated unit should state:

- one desired output;
- acceptance criteria and evidence;
- relevant sources and known constraints;
- allowed and forbidden actions;
- writable artifact or file scope;
- whether isolation is required;
- stop, budget, and escalation conditions;
- who integrates and who verifies the result.

The coordinator remains responsible for synthesis unless ownership was explicitly handed off.

## Keeping the human in the loop

Ask the operator to decide:

- priority among meaningful alternatives;
- changes to the intended outcome or system-of-record boundary;
- material scope expansion;
- difficult-to-reverse, destructive, published, or external actions;
- acceptance of residual risk or weak evidence;
- promotion of an experiment into current practice.

Routine read-only discovery, reversible repository edits within the agreed scope, and proportional
verification do not require repeated approval.

## Verification levels

1. **Self-check:** suitable for trivial, local, reversible edits.
2. **Fresh-context review:** suitable when author bias or discoverability matters.
3. **Independent specialist review:** suitable for security, correctness, architecture, or domain risk.
4. **Human acceptance:** required for intent, priority, material risk, and external consequences.

Automated checks complement rather than replace judgment. A verifier should inspect the artifact,
reproduce checks where possible, map evidence to criteria, and explicitly list uncertainty.

## Parallelism safeguards

- Do not assign two agents to edit the same artifact concurrently.
- Separate discovery from synthesis when multiple sources or perspectives are useful.
- Prefer read-only fan-out before implementation fan-out.
- Stop adding workers when coordination cost approaches the expected gain.
- Reconcile conflicting findings explicitly; do not average them into false consensus.
