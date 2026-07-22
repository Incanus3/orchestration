# 0006: Keep repository guidance person-agnostic

**Status:** Accepted  
**Date:** 2026-07-22

## Context

This repository is intended to be reusable by different people. Early guidance embedded the original
operator's name in the mission, human gates, workflows, system profiles, and experiment evidence.
That wording made general authority rules appear to belong to one person and reduced the portability
of otherwise reusable practices.

## Decision

Authored repository artifacts describe authority and responsibility through stable roles rather than
specific identities. Use:

- `requester` for the person defining the current task;
- `operator` for the person controlling a run, priorities, and consequential actions;
- `maintainer` for repository-policy ownership;
- `reviewer` for independent judgment or acceptance.

Do not name a particular person, account, email address, home directory, or personal handle as the
repository's audience, owner, gatekeeper, or default environment. Apply this rule to instructions,
foundations, decisions, workflows, loops, system profiles, examples, templates, and other authored
project guidance. Check modified authored artifacts for personal identifiers during closeout.

Factual provenance is not policy. Source and legal attribution, Git authorship, and generated task
metadata may retain identities when accuracy or tool integrity requires it, but those identities must
not determine authority or behavior.

## Consequences

The repository can be adopted without renaming its central actor or changing its human gates. Role
terms make authority clearer across individual, team, and delegated use. Maintainers incur a small
review obligation when adding or revising guidance.

## Rejected alternatives

- Replace one personal name with another configurable name: keeps general rules coupled to an
  identity and makes copied guidance fragile.
- Use only the generic word `human`: avoids names but obscures whether a statement concerns the
  requester, operator, maintainer, or reviewer.
- Rewrite generated provenance as generic actors: damages factual history and may violate the owning
  tool's data model without improving workflow portability.
