---
name: anankai-upgrade
description: Adopt a new Anankai baseline, lint rule set, dependency or template update in one or more consuming projects.
---

# Upgrade consumers

1. Identify consumers, their recorded Anankai commits, installed versions and local changes. Scope a separate diff per project. Compare old and proposed guidance, [reference notes](../../../references/README.md) and migration guidance.
2. Determine breaking API, runtime, privacy, authorization, data and lint changes. Discuss shared impacts before applying. Test a representative consumer first. Keep feature changes separate.
3. Follow [dependency guidance](../../../docs/coding-standards.md#changing-a-dependency). Apply structural updates intentionally, preserving local behavior and exceptions. Never regenerate over existing work. Update the Anankai pin, Oxlint version and lockfile, verify a frozen installation, fix new [lint findings](../../../docs/linting.md#when-a-rule-fires) and document a rollback.
4. Run [review](../anankai-review/SKILL.md) for each affected repository. Record the new baseline only after verification. Prepare linked [pull requests](../../../docs/development-workflow.md#commits-and-pull-requests) with the merge order. List outstanding consumers, compatibility gaps and approvals needed. Release each app independently.
