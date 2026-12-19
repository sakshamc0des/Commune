# Synthetic Data Report

## Status

The deterministic dataset generator is implemented in `qa/syntheticDataset.js`.
It creates the requested synthetic dataset shape, but it has **not** been written
to MongoDB. The configured environment has no `MONGODB_TEST_URI`; the seed
command stopped at its safety check before opening a database connection. No
database records were written or deleted.

## Generated Dataset Targets

| Entity | Target |
|---|---:|
| Students / synthetic student profiles | 60 |
| Additional role accounts | 3 |
| Projects / teams | 15 |
| Embedded project tasks | 100 |
| Project milestones | 35 |
| Direct messages / logical conversations | 150 / 30 |
| Connection requests | 40 |
| Posts / notifications | 15 / 150 |
| Challenges / challenge submissions | 8 / 25 |
| Opportunities / applications | 20 / 50 |
| Knowledge documents | 100 |
| Resume fixtures | 60 |
| GitHub profile / repository fixtures | 60 / 100 |
| Project chat / message fixtures | 12 / 300 |
| Certification / activity fixtures | 40 / 200 |
| AI recommendation / evaluation fixtures | 50 / 100 |

These are generator counts, not persisted-record counts.

## Safety

- The seed command requires `NODE_ENV=test` and an explicit
  `MONGODB_TEST_URI`.
- The database name must contain a `test`, `testing`, or `qa` segment.
- Production URI environment variables are never used as a fallback.
- Seed writes are deterministic upserts. There is no reset or delete operation.
- Email addresses use the reserved `.test` domain.
- GitHub profile and repository fixtures do not trigger external requests.
- Resume, project-chat, certification, activity, recommendation, and evaluation
  data are stored as QA fixture records where the application has no matching
  domain model. They do not imply those product features are implemented.

## Run

Configure an isolated MongoDB test database locally through `MONGODB_TEST_URI`,
set `NODE_ENV=test`, then run `npm run qa:seed` from `Backend/`. An optional
`QA_REFERENCE_DATE` can set the deterministic activity timeline.
