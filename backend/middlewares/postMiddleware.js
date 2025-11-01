import Post from "../models/Post.js";

export const isPostOwner = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Bài viết không tồn tại" });
    }

    // Cho phép admin hoặc chủ bài viết
    if (req.user.role === "admin" || post.author.toString() === req.user._id.toString()) {
      req.post = post; // Lưu post vào request để controller có thể sử dụng
      next();
    } else {
      res.status(403).json({ message: "Bạn không có quyền chỉnh sửa bài viết này" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};