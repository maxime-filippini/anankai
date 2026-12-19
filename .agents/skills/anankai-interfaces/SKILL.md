---
name: anankai-interfaces
description: Implement or review MCP tools, agent gateway grants, remote OAuth, HTTP routes or interface permissions.
---

# Expose an application operation

1. Read [MCP and HTTP](../../../docs/interfaces.md). Find the underlying use case. Decide whether this caller needs exposure at all. Complete the [security workflow](../anankai-security/SKILL.md) for its proposed contract.
2. Specify narrow schemas, stable tool names, role and record checks, idempotency, output projection and error guidance. Do not infer identity from input. Check [Effect transport constraints](../../../references/effect.md).
3. Test discovery and direct calls with every permitted member role and denied actors. Verify exact text and structured results, malformed input, conflicting retries and attempted approval forgery. Verify untrusted content cannot direct other calls. Omit consequential tools without an enforceable confirmation path.
4. Run local protocol tests and record the versions exercised. Treat the live OAuth and gateway smoke test as separate approved work. Finish by listing tested grants, possible state changes, denied cases and remaining compatibility gaps.
