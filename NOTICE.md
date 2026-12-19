# Notice

## Overseer lint rules

The Oxlint rules in `oxlint/` and their compiled copies in `dist/oxlint/` are copied from [dmmulroy/overseer](https://github.com/dmmulroy/overseer) at commit [9810d13bb930](https://github.com/dmmulroy/overseer/tree/9810d13bb930144ba92a00bc99401fcb886cb8e7/tools/oxlint), written by Dillon Mulroy. Overseer publishes no license. Dillon Mulroy gave permission to copy them into Anankai. He keeps the copyright in that code, and the MIT license in `LICENSE` covers only Anankai's own work.

Changes made here:

- Removed `no-shape-in-symbol-names` and `no-bypassed-e2e-evidence`.
- Renamed the `overseer` plugin to `anankai` and its entry file to `anankai-plugin.ts`.
- Extended the domain and application path check in `require-option-for-optional-values` to `packages/domain` and `packages/application`.
- Widened one property type in `no-conditional-empty-object-spread` to compile against `@oxlint/plugins` 1.98.
- Ran the tests with Vitest instead of Vite+.

## Other influences

The [Home Repo pattern](https://www.aihero.dev/the-home-repo-pattern) informs the layout. The workflows adapt ideas from the [Matt Pocock skills collection](https://github.com/mattpocock/skills). The [reference notes](references/README.md) record what was learned from other public repositories.
