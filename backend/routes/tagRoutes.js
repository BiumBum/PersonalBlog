import express from "express";
import { getTags, createTag, updateTag, deleteTag } from "../controllers/index.js";
import { protect, adminOnly } from "../middlewares/index.js";

const router = express.Router();

router.get("/", getTags);
router.post("/", protect, adminOnly, createTag);
router.put("/:id", protect, adminOnly, updateTag);
router.delete("/:id", protect, adminOnly, deleteTag);

export default router;
