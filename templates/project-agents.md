# <project> agent guide

<One sentence on the problem and its users.>

## Load the baseline

Reviewed Anankai commit `<full SHA>`. Read [Anankai's agent guide](https://github.com/maxime-filippini/anankai/blob/<full SHA>/AGENTS.md) at that revision, or a local checkout verified to be at it, and follow its task pointers. Add any product policy repository the project also follows, with its own reviewed commit. Resolve conflicting standards before changing the affected boundary. If the baseline is unavailable, inspect locally and explain what remains unverified.

Use only synthetic data and local checks by default. Keep production credentials and records out of this session. Require specific approval for live data, deployments, destructive actions, new permissions and recurring costs. Never trust a tool's requested identity.

## Work in this repository

- Domain and use cases live at `<paths>`. Start with `<public operation>` and `<behavior test>`.
- Interfaces and permissions live at `<contract paths>`. Check `<access matrix>` before changing exposure.
- Local setup uses `<install command>`. Run `<focused test>` during development and `<project check>` before completion. List any skipped proof.
- Infrastructure is owned by `<stack and path>`. Remote testing requires `<separate procedure>`.
- Local decisions and exceptions live at `<paths or none>`.
