import express from "express";
import { authenticateUser } from "../middleware/authMiddleware.js"; // Updated import statement
import { getMessages, getUsersForSidebar, sendMessage } from "../controllers/messageController.js";

const router = express.Router();

router.get("/users", authenticateUser, getUsersForSidebar);
router.get("/:id", authenticateUser, getMessages);
router.post("/send/:id", authenticateUser, sendMessage);

export default router;
