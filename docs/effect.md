# Effect v4 conventions

Use the installed version's [official API](https://effect.website/docs/v4/) and [reviewed source](../references/effect.md). Check the exact signatures, especially unstable SQL, UI and MCP APIs. Keep Effect packages compatible with one another. Isolate preview APIs at adapters and verify upgrades through behavior tests.

## Values and failure

Use pure functions for calculations and state transitions. Use Effect for effects and typed failures. In `Effect.Effect<Success, Failure, Requirements>`, treat the latter two parameters as part of the public contract. Narrow expected failures using tagged errors and recover at the layer that understands them. Use Option for expected absence in domain and application contracts, which `anankai/require-option-for-optional-values` enforces. Reserve defects for broken assumptions. Preserve interruption and useful causes internally, and project safe public errors at the boundary.

Define the schema once per representation and infer its type. Brand identifiers with validated formats. For example, a hypothetical count of whole items might be

```ts
import { Schema } from "effect"

export const ItemCount = Schema.Int.check(
  Schema.isGreaterThan(0),
).pipe(Schema.brand("ItemCount"))

export type ItemCount = typeof ItemCount.Type
export const parseCount = Schema.decodeUnknownEffect(ItemCount)
```

A fractional weight requires a separate unit-bearing value. Keep storage encodings and tool outputs explicit. Treat parsing failures as potentially sensitive because they may quote the input.

## Service composition

1. Express required capabilities as focused `Context.Service` contracts in the application package. An operation that loads a list requires the list repository. It does not need the database binding or an HTTP request.
2. Yield dependencies in `Effect.gen`. Prefer named `Effect.fn` operations for useful traces. Choose names independent of user input. Provide implementations with Layers and wire them at the runtime boundary. Import the owning Layer rather than a `make…` constructor, which `anankai/no-service-constructor-imports` enforces. Keep dependencies visible in signatures. Reuse resources only within the lifetime their host supports.
3. Put request identity in request-local context. Never close over a caller's identity in a long-lived Layer. Use scoped acquisition and release for resources. Persist essential work before responding or send it to durable execution.
4. Isolate promises with `Effect.tryPromise` and typed error conversion. Keep running effects at entry points. Supply clocks, random values, storage and integrations through testable capabilities.
5. Apply bounded concurrency and timeouts at integration boundaries. Retry only classified transient failures when an operation is idempotent or protected from replay. Preserve indeterminate write outcomes. See [interfaces](interfaces.md) and [observability](observability.md).

Test pure functions directly, and use `@effect/vitest` with test Layers for effectful behavior. Review [Cloudflare-specific examples](../references/cloudflare.md) before crossing runtime boundaries.
