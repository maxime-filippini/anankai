# Application architecture

One Git repository per cohesive product. Each is a pnpm workspace with a lockfile, catalogs for aligned versions, explicit package exports and a root check command. Start with one Worker serving the first authenticated interface. Introduce another deployable only for a demonstrated isolation, scheduling or runtime need.

## Dependency direction

Group features inside packages, such as `packages/domain/src/shopping-list/`. Add a package when it owns behavior. Keep the same names across projects and omit unused capabilities.

| Workspace | Responsibility | Allowed project dependencies |
| --- | --- | --- |
| `packages/domain` | Types, schemas, invariants, pure transitions, domain failures | None. Effect core and Schema are available |
| `packages/application` | Use cases, permissions, required service contracts | Domain |
| `packages/persistence` | SQL through Effect's platform-neutral SQL client, storage codecs and repository implementations | Application and domain |
| Optional `packages/contracts` | Public, safe schemas shared by separate transports or web clients | Domain values safe for those callers |
| `apps/server` | The HTTP server built with `effect/http`. MCP endpoint under `src/mcp/`, optional HTTP API, authentication middleware and Layer composition. Exports its routes as a Layer | Application, domain, persistence and contracts |
| Optional `apps/web` | Effect UI screens and browser client | Public contracts and design system |
| `infra/` | Alchemy stack and stage guard, the Effect-native Workers that host the apps, and Cloudflare bindings turned into application Layers | Apps |

Keep everything Cloudflare and Alchemy in `infra/`. Apps and packages never depend on or import `alchemy`, `@alchemy.run/*`, `@cloudflare/*` or `cloudflare:` modules. An app builds its server with `effect/http` and exports the routes as a Layer. `infra/` declares each Worker as an Alchemy Effect-native `Cloudflare.Worker` from the first commit, before any remote stage exists. It turns the routes into the Worker's Effect `fetch` with `HttpRouter.toHttpEffect`, built per request with `makeExecutionMemo`. Never hand-write a promise-based `export default { fetch }` entry point or a separate bundler and simulator. `infra/` also provides the application's service contracts from Cloudflare bindings, for example Effect's SQL client from a D1 binding, or a member service the app defines from the verified Access identity. Nothing imports `infra/`. Apps never reach into other apps. Within the workspace use `workspace:*` and public package exports. Enforce permitted edges, including the platform rule, with the [import boundary](linting.md#enforce-the-platform-boundary) or a dependency check in the app's local verification, including tests and relative imports.

## Discover the domain first

Use the [modeling workflow](../.agents/skills/anankai-domain/SKILL.md) before choosing tables or endpoints. A domain package should let readers answer what exists, what is allowed, what changes, and why something can fail. Use branded IDs, validated quantities, explicit units and tagged states. Represent related changes together when consistency demands it. Reserve events and separate read models for demonstrated needs.

For example, an ingredient requirement, a shopping item and a completed purchase may have different identities. Ask whether removing a recipe may remove a purchased item. Once settled, express the answer through a named transition, a typed result and a test. Keep database rows, external contracts and views separate. A domain field must never become public just because it was added.

## Shared code

Put broadly useful technical capabilities in a separate platform package. Keep independently importable exports, explicit peers, minimal side effects, and verify bundle size. Keep business behavior in the owning app. A library may accept an authorized binding, never hold another app's data or credentials.

For a self-contained library that needs no install-time build, pin a reviewed full GitHub commit such as `github:owner/repo#<full-sha>`. Anankai itself ships prebuilt lint plugins for this reason. For related workspace packages, prefer tested, versioned private artifacts with resolved sibling dependencies. Confirm installation in a clean consumer and grant only required read access. Never put tokens in URLs or tracked configuration. The [pnpm sources guide](https://pnpm.io/11.x/package-sources) covers path selectors. A subdirectory checkout does not bring its siblings along.
