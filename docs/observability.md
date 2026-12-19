# Diagnostics without user content

Use Cloudflare-native metrics, structured Worker logs and reviewed traces with Effect spans. Define a per-app diagnostic event schema and allowlist fields before emission. Test both successful and failing operations. Scope retention, sampling, cost and readers explicitly. Keep third-party error and analytics services disabled until a separate privacy and integration decision approves them.

## Signals

- Correlate a generated request ID across the entry point, use case, storage and provider operations. Use a separate job ID for retries. Emit stage, deployment revision, stable operation name, duration, outcome and safe failure code. Prefer aggregate counts to per-user telemetry.
- Track latency distributions, error rate and resource consumption. Include denied authentication and authorization counts, tool failures, dependency timeouts, D1 latency, slow or failed jobs, repeated deliveries, queue depth, missed schedules, backup freshness and deployment health when relevant.
- For each important failure define a threshold, owner and action. For example, on a missed backup verify the last recoverable copy and pause destructive changes. For repeated denials check route policy and identity configuration before changing permissions. Keep alert messages free of payloads.
- Maintain restricted audit records for significant writes, sharing, sensitive reads and security changes. Record pseudonymous actor, delegation channel, action, opaque target if necessary, time and result. Keep business history in its own protected model. Define separate retention and deletion policies for each.

## Inspect automatic collection

[Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) can collect invocation URLs and errors. Start with automatic invocation logs off, query redaction enabled where supported, and approved structured events. Review headers, paths, request IDs, exception causes, database spans and exporter attributes before enabling [traces](https://developers.cloudflare.com/workers/observability/traces/). Disable any automatic capture that cannot be made safe. Use controlled synthetic traffic to inspect what actually reaches the sink. Adjust sampling against [ingestion and storage costs](https://developers.cloudflare.com/observability/pricing/).

Never log tool arguments or results, raw requests, filenames, account addresses, cookies, tokens, SQL parameters, signed URLs, personal details or records. Use synthetic sentinel values in fixtures and assert their absence from logs, errors and spans. Treat access to live telemetry as live data access. For failures report a safe category, actionable next step and correlation ID.
