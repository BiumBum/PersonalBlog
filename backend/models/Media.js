import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  url: { type: String, required: true },  // local path hoặc cloud url
  type: { type: String, enum: ["image", "video"], required: true },
  size: Number,
  thumbnail: { type: String },            // thumbnail nếu là image
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Media", mediaSchema);
