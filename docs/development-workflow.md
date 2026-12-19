# How we work

## Before changing a project

1. Check the project's instructions, branch, status, package scripts, version pins, recorded Anankai baseline and relevant decisions. Keep changes scoped to the requested repositories.
2. Research technical facts in the checkout, installed docs and [references](../references/README.md). For unresolved user decisions, ask independent questions together with concrete recommendations. Wait on answers that affect the design. Routine implementation choices belong to the agent.
3. For a behavior change, identify callers, data ownership, invariants, examples and the smallest observable test. For a new interface, agree on the [access matrix](../templates/access-matrix.md) before exposing data. Discuss product ambiguity, new sensitive categories, cross-app integration, significant dependencies and changes affecting platform consumers.
4. Confirm the target branch in each repository and start a focused branch from it. Follow [coding standards](coding-standards.md), [architecture](architecture.md) and [testing](testing.md).

## Commits and pull requests

Land changes through pull requests, including documentation changes. Start a focused branch from the actual target. Name it for the work, such as `feat/weekly-check-in` or `docs/clarify-data-retention`. Keep unrelated changes out of the branch.

- Use [Conventional Commits 1.0](https://www.conventionalcommits.org/en/v1.0.0/) for each authored commit and the PR title. Write `type(scope): summary` with an optional scope. Use a short imperative summary. Choose `feat` for new behavior, `fix` for corrections, or a descriptive type such as `docs`, `refactor`, `test`, `build`, `ci` or `chore`.
- Examples include `feat(mcp): expose weekly check-ins`, `fix(auth): reject expired grants` and `docs: explain local setup`. Mark breaking changes with `!` before the colon or a `BREAKING CHANGE:` footer. Explain the migration in the PR.
- Group cohesive commits into one PR for one outcome. Split independent changes. For work spanning repositories, prepare one PR per affected repo, cross-link them and state dependency and merge order. Each PR should make sense to its own reviewer.
- Use the [PR template](../.github/pull_request_template.md) for intent, scope, verification, risks and related work. Keep examples synthetic and redact credentials and user data.
- Once ready for review, push the topic branch to the intended repository and open or update its PR without requesting approval. Respect explicit local-only requests. Report the PR URL and verification results.

## Review and revisions

Review the cumulative change from the merge base to the PR head, including tests, documentation and configuration. Commit boundaries help navigation. They do not define what receives approval.

1. For a published PR, prefer [Plannotator](https://plannotator.ai/code-review/) with `plannotator review --tailscale <PR_URL>` from a machine with GitHub access. Use the actual PR URL so the review follows its real base. GitHub's Files changed view is also suitable. Keep local drafts and untracked files separate from the published diff.
2. Before publication, inspect `git diff <base-ref>...HEAD` for the committed proposal and `git status --short` for omitted work. For a local preview including working changes, use `plannotator review --tailscale --base origin/<base> --no-git-remote-check` with the project's intended base. A local preview can include unrelated edits and cannot establish approval of a published revision.
3. Address feedback in focused follow-up commits on the same branch. Update the PR description and evidence, rerun affected checks, and review the resulting full diff. Identify the reviewed head SHA and any remaining blockers. Treat a closed session or feedback alone as pending review. Revisit changes after the reviewed revision before merging.
4. Merge only with owner authorization, review of the current proposal and passing required checks. If squashing, preserve a Conventional Commit subject and any breaking-change details. A review decision grants no deployment authority.

### Plannotator links

For every Plannotator review you start or restart, enable `tailscale: true` in the tool or use `--tailscale` with the CLI. As soon as the session starts, send its exact HTTPS tailnet URL as a clickable link in the owner's chat, before waiting for feedback. Keep the link out of PRs and tracked files. If Tailscale fails, report the failure instead of guessing the URL, substituting localhost or exposing the review publicly.

## Approval boundaries

Routine development includes publishing a branch for PR review and pushing follow-up commits. Get specific authorization before merging, deploying, creating remote infrastructure, accessing live records, changing permissions, performing destructive actions, adding recurring costs, publishing packages or sending external messages. Describe the affected scope, risk and rollback. Continue independent local work while blocked.

## Definition of done

- Demonstrate the behavior through the public operation and meaningful failure paths. Check [security](security.md), migrations and authorization. Reconcile access declarations, examples and tests with the implementation. Use the [release procedure](infrastructure.md#release-procedure) only for authorized releases.
- For guidance-only repositories, verify the affected guidance or tooling with that repository's checks and describe which projects might need to adopt the change.
- In every repository, review the cumulative diff for unintended changes, credentials or data leakage. Report the result, tests, assumptions and unresolved issues.

## Maintaining the rules

For a reusable lesson, propose the smallest update to its authoritative guide or executable check and list affected consumers. Avoid relaxing security or changing conventions silently. Each consumer records the reviewed Anankai commit it follows. Track upgrades in ordinary project changes. Record expensive or surprising trade-offs with the [decision template](../templates/adr.md).

The discovery, testing, diagnosis, module design, review and writing workflows here are original adaptations informed by the grilling, tdd, diagnosing-bugs, codebase-design, code-review and writing-for-agents skills from the [Matt Pocock skills collection](https://github.com/mattpocock/skills). No global skill installation is required.
