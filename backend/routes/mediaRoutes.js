import express from "express";
import multer from "multer";
import { uploadMedia, getMedia, deleteMedia } from "../controllers/index.js";
import { protect } from "../middlewares/index.js";
import { resizeImage } from "../middlewares/resizeImage.js";

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Routes
router.get("/", getMedia);
router.post("/", protect, upload.single("file"), resizeImage(200, 200), uploadMedia);
router.delete("/:id", protect, deleteMedia);

export default router;
