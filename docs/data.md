# Data, consistency and recovery

One owner per app and stage. No cross-project D1 databases, buckets, namespaces, direct queries or implicit data sharing through an agent. When a new integration is proposed, specify the minimum authorized capability, consent and revocation separately.

| Need | Starting point | Design check |
| --- | --- | --- |
| Relational data and multiple lists | D1 through Effect SQL | Index scoped queries, constrain identities and validate persisted values |
| Private attachments | R2 | Authorize retrieval, opaque scoped keys, size/type checks, safe downloads |
| Disposable cache | KV | Tolerate stale reads. Keep permissions and critical coordination elsewhere |
| Serialized changes or live collaboration | Durable Objects | Choose a meaningful key, e.g. one object per active list, and one source of truth |
| Deferred work | Queues | Deduplicate deliveries, cap attempts, handle dead letters |
| Resumable processes | Workflows | Idempotent steps, bounded retries, minimal durable payloads |
| Periodic work | Cron Triggers | Handle missed or overlapping runs under an explicit service identity |
| Incompatible runtime dependency | Cloudflare Containers | Document necessity, isolation, cost and lifecycle first |

## Persistence

Use parameterized SQL with explicit selected columns. Validate stored shapes through Effect Schema. Store currency and scale explicitly with integer minor units or exact decimals. Distinguish instants, local dates and recurring wall times. Test daylight-saving transitions in the product's time zones where relevant.

Make lost updates observable. Use conditional writes with an expected revision, uniqueness constraints or atomic batches as required. Check affected rows. The [reviewed D1 driver](../references/effect.md) supports batch operations but lacks general transaction support. A batch that updates zero rows is not inherently a failed statement. Verify the entire invariant under concurrency. Choose a different consistency boundary when an operation needs interactive serialization.

Keep numbered SQL migrations in version control. Test empty and existing synthetic databases, constrained or corrupt rows and retry after interruption. Prefer additive changes, backfill, switch readers, then remove obsolete fields in a later reviewed release. Confirm recovery before destructive migrations. All remote schema changes go through Alchemy.

## Lifecycle

Record sensitivity, visibility, retention duration, deletion, export, backup owner, tolerable loss and restore time per data set. Cover attachments, derived data, audit, queues and caches. Reject unnecessary collection. Select a finite retention period and specify when deletions age out of backups. See [security](security.md).

| Loss impact | Minimum before production |
| --- | --- |
| Disposable | Demonstrate regeneration |
| Recoverable | Document and verify native recovery coverage or equivalent |
| Important, including finances and personal history | Automated encrypted backups, failure alerts and a tested restore |
| Irreplaceable originals | Also keep an independently recoverable encrypted copy outside the primary account |

Check [D1 Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/) against the required recovery window. [R2 locks](https://developers.cloudflare.com/r2/buckets/bucket-locks/) can protect objects from accidental deletion but cannot replace a separate copy. Document store-specific options for Durable Objects and attachments. A successful export alone proves little.

Exercise restoration into an isolated destination with equivalent access controls. Verify schema, record counts, referential integrity, attachments and denied access. Account for deletions and revocations since the recovery point. Record date and result, clean up the test destination with authorization, and repeat after major storage changes. Live restore drills require separate production-data approval.
