import express from "express";
import { authenticateUser } from "../middleware/authMiddleware.js"; // Import the middleware
import { getUserNotifications, markNotificationAsRead, deleteNotification } from "../controllers/notificationController.js";

const router = express.Router();

router.use(authenticateUser); // Apply the middleware to all routes in this router

router.get("/", getUserNotifications);
router.put("/:id/read", markNotificationAsRead);
router.delete("/:id", deleteNotification);

export default router; // Corrected export statement
