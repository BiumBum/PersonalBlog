import express from "express";

import authRoutes from "./authRoutes.js";
import userRoutes from "./userRoutes.js";
import postRoutes from "./postRoutes.js";
import categoryRoutes from "./categoryRoutes.js";
import tagRoutes from "./tagRoutes.js";
import commentRoutes from "./commentRoutes.js";
import mediaRoutes from "./mediaRoutes.js";
import subscriberRoutes from "./subscriberRoutes.js";

const router = express.Router();

// gắn từng route con
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/posts", postRoutes);
router.use("/categories", categoryRoutes);
router.use("/tags", tagRoutes);
router.use("/comments", commentRoutes);
router.use("/media", mediaRoutes);
router.use("/subscribers", subscriberRoutes);

export default router;
