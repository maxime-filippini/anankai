# Infrastructure and releases

All provisioning and deployed configuration use reviewed Alchemy code, including Access, DNS, storage, migrations and external resources. Inspect [the provider notes](../references/alchemy.md) when adding capabilities. No ad hoc deployment scripts or direct console edits as a routine fallback.

## Assign ownership

Inventory relevant resources in the target account before proposing adoption. Never take ownership of an unrelated resource or use an account-wide policy by default. Scope physical names to product, app and stage. Keep logical IDs stable. Review replacement and deletion effects before renames.

- A separate foundation stack owns shared deployed resources such as identity providers, DNS zones and deployment foundations.
- A platform package offers reusable definitions. Each instantiated resource has one owning stack.
- Application `infra/` owns its Worker, app-specific Access rules, bindings, storage and schedules. It is the only workspace that uses Alchemy or Cloudflare. Destroying a preview must leave shared resources and all other stages intact.

## Separate stages

| Stage | State and resources | Authority |
| --- | --- | --- |
| Local | Local state, simulators and synthetic fixtures | Ordinary development and CI |
| Preview | Explicit remote stage with isolated hostname, Access, synthetic data and expiry | Approved integration runs |
| Production | Protected resources and reviewed [recovery](data.md#lifecycle) | Explicit release of a specific commit |

Make local the safe default. Validate stage names and fail closed on unknown or missing deployment targets. Until a remote stage is approved, the stack refuses to plan unless `AlchemyContext.dev` is true and the stage is a local one. Keep local providers and state independent of cloud credentials. [Alchemy remote state](https://alchemy.run/state-store/) may bootstrap resources during first use, including plan or dev. Explicitly select local state and [local test mode](https://alchemy.run/cloudflare/local-development/). Check every dependency for a remote override. Remote plans require authorized cloud access.

Use Cloudflare-backed Alchemy state for deployed environments. Separate credentials and state access across trust boundaries. Distinct stack names alone are not authorization. Bootstrap the backend explicitly with privileged access, protect its credentials and encryption keys, and document recovery. Serialize deployment by stack and stage.

Use protected runtime secrets and narrowly scoped deployment credentials. Separate bootstrap permissions from routine releases. Never persist plaintext credentials in state outputs, artifacts, URLs or terminal logs. Review generated resources, state readers and secret rotation procedures. Keep production credentials outside coding-agent sessions and pull request workflows.

## Release procedure

1. GitHub Actions verifies a frozen install and `pnpm check` without production credentials. Review workflow changes, minimize job permissions, pin external actions to reviewed immutable SHAs and never run untrusted code with deployment secrets.
2. After owner review and merge, require a manual release by an authorized human from trusted code. Bind the release to the reviewed SHA and stage. Revalidate the target, checks, [GitHub protection availability](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/review-deployments) and actual permission to dispatch. When the repository plan cannot enforce this, keep deploy credentials behind an owner-controlled release gate. A manual button alone may be available to other writers.
3. Review the Alchemy plan, including IAM scope, hostnames, disabled bypass paths, replacements, migrations, backup evidence, telemetry and estimated cost. Obtain separate sign-off for destructive or permission changes. Stop on unexpected drift.
4. Deploy the approved commit with Alchemy. Record safe outputs and previous working revision. Smoke-test authentication, denial and the minimum safe operation using authorized test identities. Inspect sanitized telemetry.
5. On failure, stop rollout, identify partial writes, and review a rollback to the known good revision or a forward repair. Verify schema compatibility first. Never automatically roll back data or destroy resources. Recheck permissions and record the outcome. Remove preview resources within their approved lifecycle.

## Spend

Record a monthly budget in the product's own policy. Estimate incremental storage, operations, logs, egress, retries and always-on workloads against it. Use alerts, bounded work and per-invocation limits. Investigate changes relative to the product's usage without attributing unrelated charges to it. [Workers limits](https://developers.cloudflare.com/workers/platform/spend-management/) affect unrelated Workers on the same account and exclude other products. No account-wide cutoff without an explicit decision.
