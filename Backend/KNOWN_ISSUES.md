# Known Issues and QA Blockers

1. No dedicated MongoDB test URI is configured. The normal MongoDB URI is not
   used by the QA seeder. Consequently, synthetic accounts have not been
   persisted and database-backed integration tests remain blocked.
2. The application has no project-group conversation/message model or API.
   Project chat data in the synthetic generator is QA fixture data only.
3. The inspected schemas do not include first-class resume, certification,
   repository, activity, AI recommendation, or AI evaluation collections.
   These requested records are represented as test-only QA fixtures, not
   product-domain records.
4. No admin-only QA dashboard, test-run API, report export, or dataset reset
   feature exists yet. No reset command was added.
5. AI evaluation cases are prepared but not executed. No measured model metrics
   or pass percentages are available.
6. External Gemini and GitHub integrations were not called during this
   campaign.
7. HTTP-level tests for module endpoints and permission boundaries remain
   pending; current automated coverage is limited to deterministic dataset,
   seed-safety, JWT configuration, and project access helper tests.
