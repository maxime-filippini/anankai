# <Project> access and recovery review

Owner <role>. Reviewed at <commit>. Evidence <contract and test paths>. Replace examples with actual operations and link generated declarations where available. Unlisted operations are denied.

## Operations

Use one row per interface and operation, including discovery, scheduled jobs, webhooks, exports and aggregations. Include the type of principal, required grants and record ownership check.

| Operation and transport | Who and which records | Sensitivity and visibility | Input → allowed output | Destination | Changes, confirmation and retry | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Example MCP listItems | Member with list.read on this shared list | Everyday, shared | List ID and cursor → item IDs, labels and counts | Approved agent gateway and model | Read only, bounded pages | Allowed, outsider denied, projection |
| Example MCP addItem | Member with list.write on this shared list | Everyday, shared | List, label, count and request ID → item ID | Approved agent gateway and model | Reversible, no prompt, deduplicate identical retries | Duplicate and conflicting key |
| Example MCP shareCheckIn | Owner only | Sensitive, personal | No tool until external confirmation exists | None | Denied | Absent from discovery and direct call rejected |

## Data lifecycle

| Data set and owner | Fields collected and purpose | Store and retention | Deletion, export and audit | Backup and recovery |
| --- | --- | --- | --- | --- |
| <name> | <minimum, visibility and sensitivity> | <stage, store and period> | <who, how, propagation> | <loss tolerance, restore time, owner and test> |

## Before exposure

- Identify provider processing, retention and consent for each field. Include tool-call history, errors, traces and indirect disclosures.
- Link negative tests for missing identity, another member, stale grants, forbidden fields, replay and prompt injection. Verify safe behavior after partial failure.
- Describe isolated restore steps and evidence. Record risks, decisions still pending, and any disabled operations. Do not copy real data.
