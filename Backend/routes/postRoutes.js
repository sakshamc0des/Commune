import express from "express";
import { authenticateUser } from '../middleware/authMiddleware.js';
import { createPost, getFeedPosts, deletePost, getPostById, createComment, likePost, getSuggestedUsers } from '../controllers/postController.js';

const router = express.Router();

// Authenticated routes (require authentication)
router.get("/", authenticateUser, getFeedPosts); // GET /api/v1/post/
router.post("/create", authenticateUser, createPost); // POST /api/v1/post/create
router.delete("/delete/:id", authenticateUser, deletePost); // DELETE /api/v1/post/delete/:id
router.get("/:id", authenticateUser, getPostById); // GET /api/v1/post/:id
router.post("/:id/comment", authenticateUser, createComment); // POST /api/v1/post/:id/comment
router.post("/:id/like", authenticateUser, likePost); // POST /api/v1/post/:id/like
router.get("/suggestions/users", authenticateUser, getSuggestedUsers); // GET /api/v1/post/suggestions/users

export default router;