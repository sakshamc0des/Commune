# Security

## Implemented

- JWT authentication middleware
- bcrypt password hashing
- Role middleware for institution, recruiter, mentor, and admin actions
- Bearer token frontend interceptor
- JWT fallback secret in development only
- Request body size limit
- CORS allowlist
- HTTPS server certificates
- RAG visibility and allowed-user filtering
- Profile and project ownership checks in core update paths
- Recruiter profile sharing stored as user consent

## Required before production

Replace fallback secrets, rotate exposed values, restrict CORS to deployment domains, add refresh tokens, CSRF policy, rate limiting, upload malware scanning, audit logging, organization tenant enforcement, brute-force protection, secure cookie strategy, secrets management, dependency scans, and data export/deletion workflows.
