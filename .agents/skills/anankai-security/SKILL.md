---
name: anankai-security
description: Assess authorization, sensitive data, secrets, third-party access, sharing, exports or changes to trust boundaries.
---

# Review a data flow

1. Read [security](../../../docs/security.md), [data](../../../docs/data.md), [telemetry](../../../docs/observability.md) and the product's own threat model. Identify the member or service, the record owner and every downstream recipient, including backups and models.
2. For each changed operation fill the [matrix](../../../templates/access-matrix.md) before enabling exposure. Classify visibility and sensitivity separately. Confirm necessary data, consent, grants, expiry, retention and recovery.
3. Trace authentication from each entry point. Attempt an unauthorized identity, another owner, direct invocation, an expired grant and an unexpected output field with synthetic fixtures. For an agent-driven action check [interface rules](../../../docs/interfaces.md). Verify failed checks leave state unchanged.
4. Inspect errors and telemetry with synthetic canaries. For important records verify a recovery exercise exists. Report findings with affected operation, exposure, evidence and remedy. Keep unresolved exposures disabled.
