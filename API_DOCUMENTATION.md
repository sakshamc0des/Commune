# API Documentation

All protected endpoints require `Authorization: Bearer <JWT>`.

## Existing auth

- `POST /api/v1/user/signup`
- `POST /api/v1/user/login`
- `GET /api/v1/user/profile`
- `PUT /api/v1/user/profile`

## Projects

- `POST /api/v1/projects` — create a project
- `GET /api/v1/projects?mine=true&page=1&limit=20`
- `GET /api/v1/projects/:id`
- `PUT /api/v1/projects/:id`
- `POST /api/v1/projects/:id/tasks`
- `PUT /api/v1/projects/:id/tasks/:taskId`
- `GET /api/v1/projects/:id/team-recommendations`

## Ask Commune

- `POST /api/v1/rag/documents` — ingest `{title,text,sourceType,visibility,organization,allowedUsers}`
- `POST /api/v1/rag/ask` — `{query}`

## Career

- `POST /api/v1/career/gap` — `{targetRole,requiredSkills}`
- `GET /api/v1/career/opportunities/match`
- `POST /api/v1/career/resume/parse` — `{text}`

## Innovation

- `GET /api/v1/innovation/challenges`
- `POST /api/v1/innovation/challenges` — institution, mentor, or admin
- `POST /api/v1/innovation/challenges/:id/submissions`
- `GET /api/v1/innovation/opportunities`
- `POST /api/v1/innovation/opportunities` — recruiter, institution, mentor, or admin
- `POST /api/v1/innovation/opportunities/:id/apply`
