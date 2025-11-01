import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    name: String,
    source: String, // form / campaign nào
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Subscriber", subscriberSchema);
