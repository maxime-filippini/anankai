# Security and privacy

Each product records its own threat model, members and sensitivity classes. These rules apply underneath. Common threats include outsiders, compromised email or devices, a breached app, accidental production access, malicious imported content and disclosure through agents or telemetry. A shared Cloudflare account may also host unrelated resources. Isolate by application and stage, minimize credentials, and explicitly review any account-wide privilege.

## Identify and authorize

- Map verified identities to stable internal member IDs. Technical administration grants no extra application permission.
- Use Cloudflare Access with an exact address allowlist from protected configuration and [independent MFA](https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/independent-mfa/). Prefer device authenticators, bounded sessions and fresh human verification for sensitive operations. A mailbox domain is far too broad.
- Cover every entry path, including preview and workers.dev routes, static assets and alternative hostnames. Disable unnecessary routes. For Access-protected endpoints, [verify the Access assertion](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/) using maintained verification code, trusted issuer keys with rotation, expected issuer, app audience, allowed algorithm and validity period. Fail closed on missing or invalid proof. Never trust raw email headers, model-supplied IDs or a client-selected audience.
- Authorize each operation and target record in the application, including list filters, search, attachments, exports and async delivery. Scope storage access to the authorized records and allowlist returned fields. A delegated grant can narrow the member's permissions. A separate service principal for automation gets only named operations. Never turn a machine token into a member session.
- Use per-app, per-stage identities. Bind sensitive decisions to verified channel or scope, for example a distinct MCP Access audience. Unauthenticated local fixtures must be unreachable in deployed builds. For browser writes enforce origin and CSRF defenses, secure cookie attributes and private caching rules.

## Decide separately who may read and what may leave

Classify sensitivity independently per field and operation. A harmless-looking list may contain medical clues. Never promise administrator-proof privacy from ordinary application access control. Data that must stay hidden from administrators needs an approved client-side encryption and key recovery design before collection.

Record the minimum inputs, recipients, outputs, storage, retention, logging and deletion in the project's [access matrix](../templates/access-matrix.md). Minimize secondary facts revealed by counts, errors and summaries. Explicitly approve any sensitive data sent to agent gateways, models, analytics, support or other third parties, including their retention behavior. Omit unreviewed fields by default.

## Human approval and incident response

- Coding agents use fixtures. Approval to inspect live data must identify purpose, app, fields and duration. Prefer a redacted diagnostic. Never place raw records in issues, tests or prompts. Publication, live credentials, new providers and permission changes require separate authorization.
- Enforce [tool confirmation](interfaces.md#design-a-capability) at the service. Changes to personal sharing require the owner's opt-in. Test revocation, stale grants and denial as another member.
- Keep secrets out of Git, builds, stack outputs, CLI arguments and telemetry. Use the [infrastructure procedure](infrastructure.md) for controlled injection. Protect state, logs and backups as sensitive assets.
- If exposure is suspected, stop affected work, notify the owner without reproducing the value, identify scope and preserve sanitized evidence. With incident authority, revoke sessions or rotate credentials, contain affected routes and review access. Verify remediation, including old credential rejection, before resuming.
