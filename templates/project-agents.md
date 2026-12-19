# <project> agent guide

<One sentence on the problem and its users.>

## Follow Anankai

Sessions normally start in the Anankai checkout at `<local path>`, where its skills load. A session started here first reads [Anankai's agent guide](https://github.com/maxime-filippini/anankai/blob/main/AGENTS.md) from `main` and follows its task pointers. Only the lint rules are pinned, in `package.json`. Update them through Anankai's upgrade workflow. Add any product policy repository the project also follows. Resolve conflicting standards before changing the affected boundary. If Anankai is unavailable, inspect locally and explain what remains unverified.

Use only synthetic data and local checks by default. Keep production credentials and records out of this session. Require specific approval for live data, deployments, destructive actions, new permissions and recurring costs. Never trust a tool's requested identity.

## Work in this repository

- Domain and use cases live at `<paths>`. Start with `<public operation>` and `<behavior test>`.
- Interfaces and permissions live at `<contract paths>`. Check `<access matrix>` before changing exposure.
- Local setup uses `<install command>`. Run `<focused test>` during development and `<project check>` before completion. List any skipped proof.
- Infrastructure is owned by `<stack and path>`. Remote testing requires `<separate procedure>`.
- Local decisions and exceptions live at `<paths or none>`.
