# Overseer review

[AGENT.md](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/AGENT.md) at the reviewed revision routes agents by the change they are making. Follow its short conditional pointers, especially for parser, dependency and failure changes. Our shared instructions live in AGENTS.md. Keep ignored source snapshots here instead of vendoring copies into every project.

## Code as the model

The [workspace schema](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/apps/api/src/domain/workspace.ts) makes a prefixed identifier, a constrained display name and two lifecycle states readable in one module. The [workspace suite](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/apps/api/test/e2e/suites/workspace-test-suite.ts) checks that a rename survives archiving and restoration. Express the allowed transitions as operations too. Add a rejected transition and prove the prior state survives it. Keep public, persisted and domain shapes separate whenever their responsibilities differ.

## Boundaries and verification

- [Coding standards](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/docs/coding-standards.md) separate application composition, package exports and resource lifecycle. In our layout, a component can come from the platform while its storage belongs to one app and stage.
- [Error design](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/docs/errors.md) treats recovery guidance as part of the interface. An uncertain write must not encourage a blind retry. Supply a safe status lookup and correlation ID.
- [Testing strategy](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/docs/testing.md) covers caller-reachable failures and concurrency at the transport. Keep that coverage. Our regular verification stays local and deployed tests need explicit authorization.
- [API stack](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/apps/api/alchemy.run.ts) demonstrates conditional outputs including credentials. Avoid carrying its secret-bearing output shape over. Use the narrow output in [cf-twitch](cloudflare.md) instead.

## Lint rules

The [anti-slop plugin](https://github.com/dmmulroy/overseer/blob/9810d13bb930144ba92a00bc99401fcb886cb8e7/tools/oxlint/anti-slop-plugin.ts) and its rules are copied into Anankai with the author's permission. See [linting](../docs/linting.md) for what changed. Compare the upstream rules when upgrading this pin and port fixes deliberately.
