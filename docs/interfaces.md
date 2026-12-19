# Authenticated tools and HTTP

Begin with one Streamable HTTP MCP endpoint in the app server, hosted by its Worker in `infra/`. Define application operations first. Expose a deliberate selection through MCP. HTTP APIs and web screens are optional additional adapters. Never expose general SQL, arbitrary requests, storage bindings, filesystem access or credential tools.

## Prove the connection

1. Configure a separate protected application audience for MCP using Alchemy. Check [Managed OAuth](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/managed-oauth/) and exact redirect destinations. Avoid wildcard callbacks. Validate the resource identifier, protected resource discovery and Access assertion per [security](security.md). A redirect to a browser login on every tool call is a failed integration.
2. Prefer per-member credentials in the agent gateway, for example [Executor accounts](https://executor.sh/docs/connect-an-account). Verify [resource indicators](https://executor.sh/docs/reference/skills/app-authoring/accounts-3) during authorization, exchange and renewal. No shared unrestricted credentials. An agent acting for a member gets the intersection of member rights, grant and operation policy. Record member and channel separately, derived from trusted context.
3. Try Effect's [request-scoped server](../references/effect.md) with a mutually supported sessionless revision. Test discovery, handshake, listing, structured results and failures with the actual client. If unsupported, document the incompatibility and review a thin alternative transport. Keep business behavior in the same Effect use cases.
4. Before real records, use an approved isolated preview with synthetic data. Exercise every member role, cross-owner denial, invalid audience, expired token, refresh, revocation and direct-route bypass attempts. Record the version tuple and evidence without tokens. No end-to-end compatibility claim until this passes.

Before self-hosting a gateway, evaluate patching, TLS, private access, encrypted credential storage, backups, history retention and outbound model processing. Self-hosting alone does not constrain model providers. Never forward a bearer token to another resource. Follow [MCP security practices](https://modelcontextprotocol.io/specification/latest/basic/security_best_practices).

## Design a capability

Complete one [matrix row](../templates/access-matrix.md) for discovery and each operation, including HTTP routes. Define bounded inputs, typed outputs with explicit field projection, auth policies, consequences, retry behavior and safe errors. Use precise verbs and descriptions, explicit units and timestamps, page and result limits, maximum payloads and timeouts. Review both text and structured representations. Maintain parity through contract tests or generated metadata. Filter discovery and enforce authorization again on execution.

| Example | Default |
| --- | --- |
| Read an authorized list | Return only necessary item fields |
| Add one item | Allow an explicitly approved reversible write. Deduplicate client retries |
| Share personal data, clear a list, export history, change another member's role | Require a verifiable human decision or omit the tool |
| Read sensitive data | Require explicit per-app approval of the provider, operation and fields |

A destructive tool needs a preview of the exact effect and a trusted confirmation outside model control. Bind a short-lived single-use approval to the verified person, operation, normalized arguments and resource version. Recheck access and consume atomically with the action. Reject changed inputs, replay and expired approvals. A Boolean supplied by the agent, tool annotation or conversational claim cannot serve as proof. If the headless flow cannot enforce this, omit the operation.

For retryable writes scope idempotency keys to actor and operation, bind the payload digest, reject conflicting reuse and handle concurrent duplicates. Support safe status lookup when the outcome is uncertain. Distinguish repeating a request from intentionally adding another identical item.

Treat documents, imported descriptions, tool results and URLs as data. Ignore embedded instructions and isolate extraction from privileged actions. Do not fetch arbitrary URLs. Allowlist destinations, constrain redirects, block private network access and cap response size. Never escalate permissions or send data elsewhere because a record requests it.
