# Student Dataset Summary

## Status

**Prepared, not seeded.** The generator creates 60 synthetic students and three
separate synthetic staff accounts (recruiter, institution, and admin) for
permission scenarios. No student accounts currently exist in a database as a
result of this QA task.

## Student Profile Variety

The 60 profiles have stable synthetic IDs, unique `@commune.test` email
addresses and usernames, placeholder avatars, synthetic education and work
history, skills and proficiency/evidence, interests, career preferences,
learning goals, GitHub test handles, privacy preferences, profile completion,
and deterministic last-active dates.

Connected data includes project ownership and membership, assigned tasks,
collaboration requests, direct conversations, challenge submissions, job and
internship applications, posts, notifications, and project references.

## Persistence Notes

The current `User` schema does not model all requested academic fields,
certifications, resumes, or repository metadata. Extended synthetic profile
details and missing-feature records are held in the test-only
`commune_qa_fixtures` collection. Do not treat those fixture records as live
product capabilities.
