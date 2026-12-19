---
name: anankai-infra
description: Plan or change Alchemy resources, cloud stages, release workflows, costs, observability or recovery procedures.
---

# Operate infrastructure

1. Read [infrastructure](../../../docs/infrastructure.md) and the product's own ownership and budget policy. Identify the owner, stage, credentials, affected resources, possible unrelated impact and approved scope. Start with local simulation. Even planning may bootstrap state.
2. Check [Alchemy and Distilled](../../../references/alchemy.md) before implementing a provider. Describe create, replacement, adoption and deletion effects, price impact, [monitoring](../../../docs/observability.md), [backup and recovery](../../../docs/data.md). Keep stage names and credentials isolated.
3. Exercise local configuration, negative routes, migrations and rollback assumptions. Include the behavior on a second apply. Report any gaps in local simulation.
4. Before remote actions match the requested operation to explicit authorization. For releases follow the documented manual gates. Finish with the revision, sanitized evidence, remaining risks and any cleanup still due. Never infer release permission from passing checks.
