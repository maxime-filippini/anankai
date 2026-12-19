# Coding standards

## Default tools

Strict TypeScript with explicit package exports and no unchecked indexing. Node 24 for local tooling, pnpm 11 with an exact package manager version and a committed lockfile, Oxlint and Oxfmt. Cloudflare Workers run the application. Test code in its real runtime where the distinction matters. Keep command names consistent across apps per [testing](testing.md). Extend the [shared lint configuration](linting.md) and keep its rules at error level.

### Python

Some projects also run Python outside Workers, such as scripts executed in a sandbox. Keep it in one uv project per repository with a committed `uv.lock`, the interpreter recorded in `.python-version` and exact pins for development tools. Set `exclude-newer` to the same minimum release age as pnpm. Format and lint with Ruff, check types with ty with `error-on-warning` enabled, and test with pytest. Run them from the root scripts, so `pnpm check` still verifies the whole repository. Annotate public functions and parse external input at its boundary, as in TypeScript.

Use idiomatic [Effect v4](effect.md). Check installed versions before adopting examples. Prefer existing capabilities, then Effect, then web or Cloudflare primitives, then a maintained dependency. Explain any dependency's purpose, runtime support, permissions, maintenance and bundle impact. Escalate cryptography, identity, sensitive processing and new external data destinations for review. Avoid adding a second validation or framework stack for convenience.

## Code a reader can follow

- Use precise domain names, short public APIs and feature-local modules. Put complexity such as retries, serialization or concurrency behind the operation that owns it. Prefer one substantial operation over a chain of forwarding objects.
- Start at the boundary with unknown input. Parse once into constrained values, then preserve their evidence. Revalidate stored and external values whose provenance changes. Avoid assertions, non-null escapes, implicit coercion, `any`, `Record` shapes and runtime `typeof` checks. The [lint rules](linting.md) reject the common forms. Isolate and explain unavoidable interop exceptions with tests.
- Express business rules in code. Add TSDoc for units, ownership, consistency guarantees, ambiguous effects or surprising decisions. Keep prose out of sync risk by linking to definitions and tests.
- Keep imports side-effect free. Pass capabilities explicitly. Avoid global current-user variables, module-scoped request data and ambient environment reads in domain or application code.
- Expose failures that identify a safe cause, next action, outcome certainty and correlation ID. Prevent enumeration of private resources. Keep raw SQL, stack traces and vendor errors behind the adapter.

## Changing a dependency

Review release notes and local source, update the smallest compatible set, regenerate the lockfile with pnpm, and inspect changed scripts and new transitive packages. Preserve package-age and build-script safeguards. Check one Effect runtime, local verification and consumer compatibility. Use the [upgrade skill](../.agents/skills/anankai-upgrade/SKILL.md) when adopting a new Anankai baseline.
