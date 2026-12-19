import express from 'express';
import { authenticateUser } from '../middleware/authMiddleware.js';
import { ingestDocument, askCommune } from '../controllers/ragController.js';
const router = express.Router();
router.use(authenticateUser);
router.post('/documents', ingestDocument);
router.post('/ask', askCommune);
export default router;
