import express from "express";
import { addSubscriber, getSubscribers } from "../controllers/index.js";
import { protect, adminOnly } from "../middlewares/index.js";

const router = express.Router();

// Người dùng đăng ký newsletter (public)
router.post("/", addSubscriber);

// Admin xem danh sách subscriber
router.get("/", protect, adminOnly, getSubscribers);

export default router;
