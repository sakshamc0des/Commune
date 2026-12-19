import express from 'express';
import { signup, login, getSuggestedConnections, getPublicProfile, getQaStudentDirectory, updateProfile, getCurrentUser, getMessagesUsers } from '../controllers/userController.js';
import { authenticateUser, optionalAuthenticateUser } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/suggestions", authenticateUser, getSuggestedConnections);
router.get("/profile", authenticateUser, getCurrentUser);
router.put("/profile", authenticateUser, updateProfile);
router.get("/user", authenticateUser, getCurrentUser);
router.get("/auth/user", authenticateUser, getCurrentUser);
router.get("/messages/users", authenticateUser, getMessagesUsers); // New route for fetching messaging users
router.get("/qa/students", authenticateUser, getQaStudentDirectory);
router.get("/:username", optionalAuthenticateUser, getPublicProfile);

export default router;
