# Database Schema

The application uses a dedicated MongoDB database named `Commune`. Its connection is configured through `MONGO_URI` or `MONGODB_URI` and initialized with `cd Backend && npm run db:init`.

MongoDB collections are created through Mongoose models.

- `users`: profile, skills, skill evidence, interests, career preferences, role, organization, consent
- `organizations`: institution/company/community metadata and membership
- `projects`: owner, required skills, technologies, members, tasks, milestones, resources, visibility
- `opportunities`: listings, required skills, eligibility, applications, publisher and deadline
- `challenges`: organizer, requirements, submissions, dates and status
- `ragdocuments`: title/text, source metadata, visibility, organization and allowed users

Existing collection names include `Book`, `Post`, `Message`, `Notification`, and connection models.

Indexes exist for project text search and project owner/status; text indexes exist on opportunity and RAG fields. Additional compound and tenant indexes should be measured before production deployment.
