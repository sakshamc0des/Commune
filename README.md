# Commune 2.0

Commune is a MERN-based university collaboration and career intelligence platform. It includes projects and team recommendations, Ask Commune retrieval, career gap analysis, innovation challenges, opportunities, and a responsive React UI.

## Run locally

```bash
cd Backend
npm install
npm start

cd ../Frontend
npm install
npm run dev
```

Open the Vite URL printed by the dev server. The API defaults to `https://localhost:4001`; provide `Backend/server.key` and `Backend/server.cert` locally for HTTPS. These private TLS files are ignored by Git and must not be committed.

Set `MONGO_URI` or `MONGODB_URI` and `JWT_SECRET` environment variables for production. To initialize the dedicated Commune database and baseline organization/resource records, run `npm run db:init` from `Backend/`. Default MongoDB is `mongodb://localhost:27017/Commune`.

## Synthetic QA profiles

The isolated QA dataset includes 60 student accounts and three staff accounts with locally generated illustrated avatars. Regenerate the avatar assets with `node Backend/qa/generateSyntheticAvatars.js`; seed or refresh the dataset only in the local QA database with `cd Backend && npm run seed:qa`.

## Key routes

- `/intelligence` — project, Ask Commune, career, and innovation experience
- `/api/v1/projects` — project workspace and team recommendations
- `/api/v1/rag` — permission-filtered Ask Commune documents and answers
- `/api/v1/career` — career gap and resume text analysis
- `/api/v1/innovation` — challenges and opportunities
