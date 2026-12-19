# Deployment

## Local

1. Set `MONGODB_URI` and `JWT_SECRET`.
2. Start MongoDB.
3. `cd Backend && npm install && npm start`
4. `cd Frontend && npm install && npm run dev`

The backend reads certificates from `Backend/server.key` and `Backend/server.cert` relative to `index.js`; this works regardless of the process working directory.

## Production preparation

For a Render web service with **Root Directory** set to `Backend`, set:

- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`

The backend build script installs the frontend from its lockfile and creates `Frontend/dist`, which the Express server serves. Running only `npm install` does not build the frontend.

Configure `MONGODB_URI` with the intended production database, a `JWT_SECRET` of at least 32 characters, and `FRONTEND_URL=https://frontend-tau-nine-57.vercel.app` (multiple allowed origins can be comma-separated). The frontend defaults API and Socket.IO traffic to `https://commune-szhf.onrender.com`; override these at Vercel build time with `VITE_API_URL` and `VITE_SOCKET_URL` only when using a different backend domain. If a database credential has been exposed, rotate it in MongoDB Atlas and update the Render environment variable; do not reuse the exposed credential. Render terminates public HTTPS at its edge, so the backend listens over HTTP internally and does not need `server.key` or `server.cert`. Render sets `RENDER=true`; `NODE_ENV=production` also selects this mode.

For deployments outside Render that do not set `NODE_ENV=production`, the backend uses HTTPS and requires `Backend/server.key` and `Backend/server.cert`. Build the frontend with `npm run build`. Do not commit secrets or reuse the development JWT fallback. Configure environment-specific CORS and Cloudinary credentials.

Docker, CI/CD workflows, monitoring, Redis, production AI services, and cloud deployment have not been implemented or claimed as deployed.
