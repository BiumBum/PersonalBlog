import Media from "../models/Media.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// 📌 Upload media (local hoặc cloud)
export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileType = req.file.mimetype.startsWith("image") ? "image" : "video";

    let fileUrl;

    if (process.env.USE_CLOUD === "true") {
      // Upload lên Cloudinary
      const uploadResult = await cloudinary.uploader.upload(req.file.path, {
        resource_type: fileType === "video" ? "video" : "image",
        folder: "blog_media",
      });
      fileUrl = uploadResult.secure_url;

      // Xoá file local sau khi upload lên cloud
      fs.unlinkSync(req.file.path);
    } else {
      // Lưu local (dev mode)
      fileUrl = `/uploads/${req.file.filename}`;
    }

    const media = new Media({
      filename: req.file.originalname,
      url: fileUrl,
      thumbnail: req.file.thumbnail || fileUrl, // nếu có thumbnail thì lưu
      type: fileType,
      size: req.file.size,
      uploadedBy: req.user?._id || null,
    });

    await media.save();
    res.status(201).json(media);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Lấy tất cả media
export const getMedia = async (req, res) => {
  const files = await Media.find().populate("uploadedBy", "username email");
  res.json(files);
};

// 📌 Xoá media (local/cloud)
export const deleteMedia = async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) return res.status(404).json({ message: "Media not found" });

  if (process.env.USE_CLOUD === "true") {
    // lấy public_id từ url của cloudinary
    const publicId = media.url.split("/").slice(-1)[0].split(".")[0];
    await cloudinary.uploader.destroy(`blog_media/${publicId}`, {
      resource_type: media.type === "video" ? "video" : "image",
    });
  } else {
    // Xoá file local
    const localPath = `uploads/${media.url.split("/uploads/")[1]}`;
    if (fs.existsSync(localPath)) {
      fs.unlinkSync(localPath);
    }
  }

  await Media.findByIdAndDelete(req.params.id);
  res.json({ message: "Media deleted" });
};
