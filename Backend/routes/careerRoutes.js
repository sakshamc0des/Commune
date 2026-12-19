import express from 'express';
import { authenticateUser } from '../middleware/authMiddleware.js';
import { careerGap, matchOpportunities, parseResumeText } from '../controllers/careerController.js';
const router = express.Router();
router.use(authenticateUser);
router.post('/gap', careerGap);
router.get('/opportunities/match', matchOpportunities);
router.post('/resume/parse', parseResumeText);
export default router;
