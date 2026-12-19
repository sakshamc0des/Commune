import express from 'express';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import http from 'http';
import https from 'https';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
import bookRoutes from './routes/bookRoutes.js';
import userRoute from './routes/user.route.js';
import postRoutes from './routes/postRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import connectionRoutes from './routes/connectionRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import careerRoutes from './routes/careerRoutes.js';
import ragRoutes from './routes/ragRoutes.js';
import innovationRoutes from './routes/innovationRoutes.js';
import { connectDatabase } from './config/database.js';
import intelligenceRoutes from './routes/intelligenceRoutes.js';
import { validateJwtSecret } from './config/security.js';
import { attachSocketServer } from './lib/socket.js';
import './models/organizationModel.js';

const environmentPath = process.env.DOTENV_CONFIG_PATH || '.env';
dotenv.config({
  path: path.resolve(__dirname, environmentPath),
  override: Boolean(process.env.DOTENV_CONFIG_PATH),
});
process.env.JWT_SECRET = validateJwtSecret(process.env.JWT_SECRET);

const app = express();
const useQaHttp = process.env.QA_HTTP === 'true';
const useHttps = !useQaHttp
  && process.env.NODE_ENV !== 'production'
  && process.env.RENDER !== 'true';
if (useQaHttp && process.env.NODE_ENV !== 'qa') {
  throw new Error('QA_HTTP can only be enabled when NODE_ENV=qa');
}

const allowedOrigins = [
    'https://frontend-tau-nine-57.vercel.app',
    'http://localhost:5173',
    'http://localhost:5174',
    'https://localhost:5173',
    'https://localhost:5174',
    'https://localhost:5175',
    'https://localhost:5176',
    'https://localhost:5177',
    'https://localhost:5178',
    'https://localhost:5179',
    'http://localhost:5175',
    'http://127.0.0.1:5175',
    'wss://localhost:5173',
    'wss://localhost:4001'
];
const configuredFrontendOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
allowedOrigins.push(...configuredFrontendOrigins);
const isAllowedOrigin = (origin) => useQaHttp
  ? /^http:\/\/(localhost|127\.0\.0\.1):517[5-9]$/.test(origin)
  : allowedOrigins.includes(origin);
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || isAllowedOrigin(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '5mb' }));

app.use(express.static(path.join(__dirname, '../Frontend/dist')));

app.use('/api/v1/book', bookRoutes);
app.use('/api/v1/user', userRoute);
app.use('/api/v1/post', postRoutes);
app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/connections', connectionRoutes);
app.use("/api/v1/messages", messageRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/career', careerRoutes);
app.use('/api/v1/rag', ragRoutes);
app.use('/api/v1/innovation', innovationRoutes);
app.use('/api/v1/intelligence', intelligenceRoutes);

app.get('/api/v1/', (req, res) => {
  res.status(200).json({ message: 'Welcome to the API. Available routes: /api/v1/user, /api/v1/post, etc.' });
});

connectDatabase()
  .then(() => console.log(`Connected to MongoDB database: ${mongoose.connection.name}`))
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  });

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../Frontend/dist/index.html'));
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong' });
});

// Updated certificate paths
let sslOptions = {};
if (useHttps) {
  const keyPath = path.join(__dirname, 'server.key');
  const certPath = path.join(__dirname, 'server.cert');
  console.log(`Reading SSL key from: ${keyPath}`);
  console.log(`Reading SSL cert from: ${certPath}`);

  try {
    sslOptions = {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath),
    };
  } catch (error) {
    console.error('Error reading SSL certificate or key:', error.message);
    process.exit(1);
  }
}

const server = useHttps
  ? https.createServer(sslOptions, app)
  : http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      if (!origin || isAllowedOrigin(origin)) return callback(null, true);
      return callback(new Error('Origin is not allowed by CORS'));
    },
    methods: ['GET', 'POST'],
    credentials: true,
  },
  transports: ['websocket', 'polling'],
  secure: useHttps,
  allowEIO3: true
});
attachSocketServer(io);

const PORT = process.env.PORT || 4001;
const HOST = useQaHttp ? '127.0.0.1' : undefined;
server.listen(PORT, HOST, () => {
  const protocol = useHttps ? 'https' : 'http';
  const host = HOST || '0.0.0.0';
  console.log(`Server is running on ${protocol}://${host}:${PORT}`);
});
