# Cloudflare application patterns

## cf-twitch

[Worker runtime](https://github.com/dmmulroy/cf-twitch/blob/453f60615aed59462979cf0d8ad342a1b75e4fa0/apps/api/src/runtime/twitch-worker.ts) assembles service Layers, feature handlers and the HTTP host in one composition root. Its `fetch` is an Effect `HttpEffect` built per execution with `makeExecutionMemo`, because workerd never closes the Worker constructor's scope. Keep feature code unaware of provisioning. Anankai apps go one step further than cf-twitch, which declares its Worker in `apps/api`. They keep the routes in `apps/server` and the Worker in `infra/`. [Stack setup](https://github.com/dmmulroy/cf-twitch/blob/453f60615aed59462979cf0d8ad342a1b75e4fa0/apps/api/alchemy.run.ts) checks stage names before declaring resources and projects only a URL. Adopt both safeguards, with separate local state.

[Telemetry configuration](https://github.com/dmmulroy/cf-twitch/blob/453f60615aed59462979cf0d8ad342a1b75e4fa0/apps/api/src/runtime/twitch-telemetry.ts) uses optional configuration and a redacted credential. A redacted credential does not sanitize telemetry payloads. Keep third-party exporters disabled. [Verification](https://github.com/dmmulroy/cf-twitch/blob/453f60615aed59462979cf0d8ad342a1b75e4fa0/docs/verification.md) distinguishes type-level, real storage and workerd evidence. Use the smallest reliable check per behavior and list unproved deployment assumptions.

## cf-workflow-pool

[Pool definition](https://github.com/dmmulroy/cf-workflow-pool/blob/73e0f2f5d3b72d85a17384638716c4b0490e16aa/packages/wf-pool/src/workflow-pool.ts) requires serializable input and output schemas without hidden service requirements. It validates settings beyond TypeScript's guarantees. [Run parameters](https://github.com/dmmulroy/cf-workflow-pool/blob/73e0f2f5d3b72d85a17384638716c4b0490e16aa/packages/wf-pool/src/workflow-pool-run.ts) use tagged alternatives for distinct entry paths. For jobs, encode only minimal durable identifiers, decode at delivery, and check authorization again. Pre-warmed instances add cost and coordination. Require measured latency needs before considering a pool.
