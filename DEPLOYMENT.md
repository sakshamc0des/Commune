# Deployment

## Local

1. Set `MONGODB_URI` and `JWT_SECRET`.
2. Start MongoDB.
3. `cd Backend && npm install && npm start`
4. `cd Frontend && npm install && npm run dev`

The backend reads certificates from `Backend/server.key` and `Backend/server.cert` relative to `index.js`; this works regardless of the process working directory.

## Production preparation

On Render, configure `MONGODB_URI` and a `JWT_SECRET` of at least 32 characters. Render terminates public HTTPS at its edge, so the backend listens over HTTP internally and does not need `server.key` or `server.cert`. Render sets `RENDER=true`; `NODE_ENV=production` also selects this mode.

For deployments outside Render that do not set `NODE_ENV=production`, the backend uses HTTPS and requires `Backend/server.key` and `Backend/server.cert`. Build the frontend with `npm run build`. Do not commit secrets or reuse the development JWT fallback. Configure environment-specific CORS and Cloudinary credentials.

Docker, CI/CD workflows, monitoring, Redis, production AI services, and cloud deployment have not been implemented or claimed as deployed.
