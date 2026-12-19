# Lint rules

Anankai ships an [Oxlint](https://oxc.rs/docs/guide/usage/linter) configuration and two JavaScript plugins. They reject the cheapest ways for code, human or generated, to fake evidence it does not have. Lint catches syntax. Data flow, duplicated validation and persistence choices still need review and behavior tests.

## Adopt the configuration

Install Anankai pinned to a reviewed full commit, then extend its configuration from the project's `.oxlintrc.json`.

```sh
pnpm add -D oxlint@1.98.0 "anankai@github:maxime-filippini/anankai#<full-sha>"
```

```json
{
  "extends": ["./node_modules/anankai/oxlint/recommended.json"],
  "ignorePatterns": [".alchemy/**", "dist/**"]
}
```

Keep the consumer's Oxlint version equal to Anankai's. The package exports prebuilt JavaScript from `dist/`, because Node does not strip TypeScript types under `node_modules`. Run `pnpm build` after changing a rule and commit the result. `pnpm check` fails while `dist/` differs from a fresh build.

## What the rules enforce

| Rule | Rejects | Standard |
| --- | --- | --- |
| `anti-slop/no-chained-type-assertions` | `value as unknown as Target` and other assertion chains | [Parse once](coding-standards.md#code-a-reader-can-follow) |
| `anti-slop/no-widen-then-assert` | Widening a known value, then asserting the wider binding back | Parse once |
| `anti-slop/no-known-value-widening` | Annotating a known value as `unknown`, `object` or a generic record | Parse once |
| `anti-slop/no-unknown-parameters` | `unknown` parameters other than `cause` | Parse once |
| `anti-slop/no-unknown-type-aliases` | Aliases that only rename `unknown` | Parse once |
| `anti-slop/no-object-parameters` | Parameters typed as `object` | Parse once |
| `anti-slop/no-record-type` | `Record<…>` in place of a parsed owner type | Parse once |
| `anti-slop/no-runtime-typeof` | Narrowing with runtime `typeof` instead of a schema | Parse once |
| `anti-slop/no-conditional-empty-object-spread` | `...(cond ? { a } : {})`, with an autofix when equivalent | Readable code |
| `anankai/require-option-for-optional-values` | `T \| undefined`, `T \| null` and `?:` in domain and application contracts | [Effect values](effect.md#values-and-failure) |
| `anankai/no-service-constructor-imports` | Importing a local `make…` service constructor outside tests | [Service composition](effect.md#service-composition) |
| `typescript/consistent-type-assertions` | Any `as` or angle-bracket assertion | Parse once |
| `typescript/no-explicit-any`, `typescript/no-non-null-assertion` | `any` and `!` escapes | Parse once |

`require-option-for-optional-values` applies to files under `src/domain`, `src/application`, `packages/domain` and `packages/application`, and to `*.domain.ts` or `*.application.ts` files. It skips tests, fixtures, generated code and transport, adapter or infrastructure folders.

### Enforce the platform boundary

The configuration applies `no-restricted-imports` to `apps/**` and `packages/**`. It rejects `alchemy`, `@alchemy.run/*`, `@cloudflare/*` and `cloudflare:` modules there, so only `infra/` reaches the platform. See [architecture](architecture.md#dependency-direction).

## When a rule fires

Fix the evidence, not the diagnostic. Parse at the I/O boundary with Effect Schema, keep the inferred type, or represent absence with Option. Disable a rule inline only for real interop with a reason and a test that covers the boundary. Never relax a rule in the shared configuration to unblock one project. Propose a rule change here with fixtures for both the accepted and rejected forms.

## Change a rule

Rules live in `oxlint/rules/` with a colocated `RuleTester` suite. Cover valid forms, invalid forms and autofix output. Keep messages actionable. Then run `pnpm build` and `pnpm check`. Type-aware rules such as `typescript/no-unsafe-type-assertion` need Oxlint's type-aware mode and stay out of the shared configuration until consumers adopt it.

## Provenance

The rules come from Dillon Mulroy's [overseer](https://github.com/dmmulroy/overseer/tree/9810d13bb930144ba92a00bc99401fcb886cb8e7/tools/oxlint) and are used with his permission. The [notice](../NOTICE.md) lists what changed here.
