# Anankai

Engineering standards, agent skills and lint rules for TypeScript applications built with [Effect](https://effect.website/) v4 on Cloudflare Workers and [Alchemy](https://alchemy.run/).

Coding agents read [AGENTS.md](AGENTS.md), which sends them to the right guide for the change they are making. The [Oxlint rules](docs/linting.md) enforce the parts that syntax can catch. Projects follow `main` for guidance, pin the lint rules to a reviewed commit and add their own product policy on top.

The name joins Ananke, the Greek personification of necessity whom even the gods obeyed, with AI.

## Use it in a project

1. Copy the [project guide template](templates/project-agents.md) into the project's `AGENTS.md`. Keep its link to this repository and check the project out beside Anankai, since agents find projects that way.
2. Install the lint rules pinned to a reviewed commit and extend [the shared configuration](docs/linting.md#adopt-the-configuration).
3. Install the [PR template](.github/pull_request_template.md) at the same path, or adapt the project's existing one.
4. Adopt later lint rules through the [upgrade workflow](.agents/skills/anankai-upgrade/SKILL.md).

Start sessions at the root in Codex, Claude Code or Gemini via Antigravity, both to work on Anankai and to change a project, so the skills load. Keep this checkout on an up-to-date `main` and make Anankai changes in worktrees. Codex and Antigravity use AGENTS.md and .agents/skills. Claude reads CLAUDE.md and the .claude/skills directory link. Keep symlinks intact.

## First checkout

Use Git, Node.js 24 and pnpm 11.23.0.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm references:sync
pnpm references:check
```

The first check works without reference clones. Sync uses GitHub over HTTPS to fetch reviewed source snapshots into ignored `upstream/`. See [sync and updates](references/README.md#sync-and-updates).

## Maintenance

- Change a durable engineering rule in its owning guide under [docs](docs/development-workflow.md). Put repeatable actions and exit criteria in a skill. Link either from AGENTS.md when its trigger is new.
- When editing skills, keep one direct directory per skill and a short description with the invocation condition. Preserve one definition for all clients. Check local links and examples after moves.
- `pnpm format` formats the TypeScript and JSON tools. `pnpm build` compiles the lint plugins into the committed `dist/`. `pnpm check` runs formatting verification, the `dist/` freshness check, lint with Anankai's own rules, type checks, tests and guidance validation. `pnpm references:check` also verifies the installed upstream pins and source files.
- Merged guidance applies to every project at its next session. Describe which projects a change affects and any follow-up change they need.

## Contributing

Use [Conventional Commits and a focused pull request](docs/development-workflow.md#commits-and-pull-requests) targeting `main`. Fill in the PR template with verification results and remaining risks.

## License

MIT for Anankai's own work. The lint rules copied from [overseer](https://github.com/dmmulroy/overseer) remain Dillon Mulroy's and are used with his permission. See [NOTICE](NOTICE.md).
