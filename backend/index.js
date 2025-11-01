import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import routes from "./routes/index.js";
import { errorHandler, notFound } from "./middlewares/index.js";

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 3000;

// Middleware parse JSON
app.use(express.json());

// __dirname trong ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Static folder cho uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes chính
app.use("/api/v1", routes);

// 404
app.use(notFound);

// Middleware xử lý lỗi chung
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});
