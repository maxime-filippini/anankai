# Verification strategy

Work in vertical slices. Start with a concrete behavior at the public boundary, observe the intended failure, implement the smallest change that passes, then improve structure with tests green. For bugs, capture the failing case before fixing. For a difficult regression, narrow the reproducer, compare a known good case, test one hypothesis at a time and remove diagnostic probes.

## Application commands

| Command | Contract |
| --- | --- |
| `pnpm dev` | `alchemy dev --stage local` from `infra/` against synthetic data and local state, no remote provisioning |
| `pnpm test` | Fast behavior tests with Vitest and Effect Vitest |
| `pnpm test:integration` | Isolated local bindings, migrations, transport and persistence |
| `pnpm typecheck`, `pnpm lint`, `pnpm format` | Strict types, lint including boundaries, explicit formatting writes |
| `pnpm build` | Only for artifacts outside Alchemy. Alchemy bundles Workers during deploy, so the local integration deploy proves they build |
| `pnpm check` | Non-writing format check, lint, types, unit and local integration tests, and the build when one exists |

These commands describe application repositories. In a repository with [Python](coding-standards.md#python), `pnpm lint` and `pnpm format` also cover Ruff and ty, and `pnpm check` also runs pytest. Keep remote smoke tests separate and opt-in. Avoid ambient cloud configuration. For Alchemy integration tests explicitly set local state plus `Test.make({ dev: true })` from `@alchemy.run/test/Vitest` and check for connected dependencies. Run Alchemy locally with `ALCHEMY_HOME` set to an empty directory inside the ignored `.alchemy/` and `ALCHEMY_TELEMETRY_DISABLED=1`. Then local runs cannot read cloud profiles stored in `~/.alchemy` and send no usage telemetry. A run that needs credentials then fails instead of reaching the cloud. See [infrastructure](infrastructure.md).

## Evidence per changed operation

- Domain behavior including invalid transitions, units, edge values and deterministic time. Use explicit examples and generated properties when they reveal more cases.
- Use cases with success, rejected access, typed failures and state after failure. Test through operations. Use real local storage for persistence guarantees, and controlled external providers for deterministic failure paths.
- Migration from a populated older fixture, persistence across requests, concurrency, retries and partial failure. For Durable Objects verify instance separation and restart behavior. For queues check duplicate delivery.
- MCP discovery, version negotiation, schema errors, caller-visible errors, projections, delegation, idempotency and confirmation replay. Exercise every kind of permitted member, restricted automation and an outsider. Assert that denied actions have no side effects.
- Use an in-memory client for fast contract tests, the app's routes in-process with `HttpRouter.toWebHandler`, then the `infra/` Worker on local workerd over the wire. Test credential and telemetry leakage with canaries. UI work also follows [web checks](web.md).

List evidence per behavior. Mark unsupported or untested cases explicitly. Local mocks cannot establish production OAuth compatibility. Before enabling real data, follow the [integration proof](interfaces.md#prove-the-connection) and [release gates](infrastructure.md#release-procedure).
