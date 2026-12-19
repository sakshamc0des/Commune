# Deployment

## Local

1. Set `MONGODB_URI` and `JWT_SECRET`.
2. Start MongoDB.
3. `cd Backend && npm install && npm start`
4. `cd Frontend && npm install && npm run dev`

The backend reads certificates from `Backend/server.key` and `Backend/server.cert` relative to `index.js`; this works regardless of the process working directory.

## Production preparation

Build the frontend with `npm run build`. Serve `Frontend/dist` behind a reverse proxy or configure the Express fallback. Use real HTTPS certificates and a managed MongoDB deployment. Do not commit secrets or reuse the development JWT fallback. Configure environment-specific CORS and Cloudinary credentials.

Docker, CI/CD workflows, monitoring, Redis, production AI services, and cloud deployment have not been implemented or claimed as deployed.
