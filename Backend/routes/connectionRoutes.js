import express from 'express';
import { authenticateUser } from '../middleware/authMiddleware.js'; // Import the middleware
import { acceptConnectionRequest, getConnectionRequests, getConnectionStatus, getUserConnections, rejectConnectionRequest, removeConnection, sendConnectionRequest } from '../controllers/connectionController.js';

const router = express.Router();

router.use(authenticateUser); // Apply the middleware to all routes in this router

router.post("/request/:userId", sendConnectionRequest);
router.put("/accept/:requestId", acceptConnectionRequest);
router.put("/reject/:requestId", rejectConnectionRequest);
router.get("/requests", getConnectionRequests);
router.get("/", getUserConnections);
router.delete("/:userId", removeConnection);
router.get("/status/:userId", getConnectionStatus);

export default router;
