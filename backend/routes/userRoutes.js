import express from "express";
import { getUsers, getUser, createUser, updateUser, deleteUser } from "../controllers/userController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, getUsers);
router.get("/:id", protect, getUser);
router.post("/", protect, adminOnly, createUser);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;
