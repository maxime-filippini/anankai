---
name: anankai-review
description: Review a full pull request, prepare a local PR proposal or verify revisions after Plannotator feedback in a project that follows Anankai.
---

# Review a pull request

1. Read [the review workflow](../../../docs/development-workflow.md#review-and-revisions). Identify the PR, target branch, head SHA and acceptance examples. Review the cumulative diff for each repository separately. For local proposals, distinguish pending working changes from commits. Check commit subjects and the PR title against [the convention](../../../docs/development-workflow.md#commits-and-pull-requests).
2. For a guidance repository, walk the affected instructions as an agent would, check examples and verify tooling behavior. Run its checks. Skip application-specific criteria.
3. For an application, trace caller-visible outcomes, error recovery and side effects. Check [module boundaries](../../../docs/architecture.md), [standards](../../../docs/coding-standards.md), [lint results](../../../docs/linting.md), [security](../anankai-security/SKILL.md) and the project's instructions. Examine migrations, stage isolation and unexpected exposure. Run the relevant [checks](../../../docs/testing.md).
4. Report findings by severity with path, line, failure scenario, proposed fix and evidence. Distinguish missing coverage from observed defects. State remaining risk even when there are no findings.
5. Hand off the PR URL and reviewed revision. For explicitly local work, report the branch, base and proposed [PR description](../../../.github/pull_request_template.md). Whenever you launch Plannotator, [send the tailnet link](../../../docs/development-workflow.md#plannotator-links) immediately. Keep feedback fixes on the same PR, verify the updated head and distinguish open findings from resolved ones.
