---
name: anankai-architecture
description: Design package boundaries, choose dependencies, compose Effect services, change persistence, or introduce a web interface in an Anankai project.
---

# Design and verify a change

1. Locate the operation in [the workspace map](../../../docs/architecture.md). Trace its callers and imports. Identify the smallest public operation that hides meaningful mechanics. Check [coding standards](../../../docs/coding-standards.md) and [Effect conventions](../../../docs/effect.md).
2. Keep behavior with its feature. Move domain decisions out of transports and adapters. Supply infrastructure through application contracts and Layers provided in `infra/`. Choose persistence using [data guidance](../../../docs/data.md). For new UI work read [web interfaces](../../../docs/web.md).
3. For a new dependency inspect the installed versions and [source notes](../../../references/README.md). Explain the gap, permissions, upgrade impact and runtime cost. Discuss changes that affect other projects.
4. Verify package exports, dependency direction, runtime compatibility, failure paths and focused tests. Run the [lint rules](../../../docs/linting.md), including the platform boundary. Check a representative consumer when changing shared behavior. Record a [decision](../../../templates/adr.md) only for a durable trade-off.
