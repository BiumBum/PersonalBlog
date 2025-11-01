import express from "express";
import { getPosts, getPost, createPost, updatePost, deletePost } from "../controllers/postController.js";
import { protect, editorOnly } from "../middlewares/authMiddleware.js";
import { isPostOwner } from "../middlewares/postMiddleware.js";

const router = express.Router();

// Public routes với một số giới hạn dựa trên role trong controller
router.get("/", getPosts);
router.get("/:id", getPost);

// Routes yêu cầu editor role
router.post("/", protect, editorOnly, createPost);

// Routes yêu cầu editor role + ownership
router.put("/:id", protect, editorOnly, isPostOwner, updatePost);
router.delete("/:id", protect, editorOnly, isPostOwner, deletePost);

export default router;
