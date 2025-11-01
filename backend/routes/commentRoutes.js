import express from "express";
import { getComments, createComment, deleteComment } from "../controllers/index.js";
import { protect } from "../middlewares/index.js";

const router = express.Router();

// Lấy toàn bộ comment của 1 bài viết
router.get("/:postId", getComments);

// Tạo comment cho bài viết (cần đăng nhập)
router.post("/:postId", protect, createComment);

// Xoá 1 comment theo id (tối thiểu cần đăng nhập; có thể mở rộng kiểm tra chủ sở hữu/admin)
router.delete("/:id", protect, deleteComment);

export default router;
