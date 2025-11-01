import Post from "../models/Post.js";

export const getPosts = async (req, res) => {
  try {
    const query = {};
    
    // Nếu không phải admin/editor, chỉ lấy các bài published
    if (!req.user || (req.user.role !== "admin" && req.user.role !== "editor")) {
      query.status = "published";
    }
    
    const posts = await Post.find(query)
      .populate("author", "username email")
      .populate("category", "name")
      .populate("tags", "name");
    
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username email")
      .populate("category", "name")
      .populate("tags", "name");
    
    if (!post) {
      return res.status(404).json({ message: "Bài viết không tồn tại" });
    }

    // Kiểm tra quyền xem bài draft
    if (post.status === "draft") {
      if (!req.user || (req.user.role !== "admin" && req.user.role !== "editor" && 
          post.author.toString() !== req.user._id.toString())) {
        return res.status(403).json({ message: "Không có quyền xem bài viết này" });
      }
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const post = new Post({
      ...req.body,
      author: req.user._id,
      status: req.body.status || "draft" // Mặc định là draft nếu không specified
    });
    
    await post.save();
    
    // Populate thông tin cần thiết trước khi trả về
    await post.populate([
      { path: "author", select: "username email" },
      { path: "category", select: "name" },
      { path: "tags", select: "name" }
    ]);
    
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    // req.post đã được set bởi middleware isPostOwner
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { ...req.body, lastModifiedBy: req.user._id },
      { new: true }
    ).populate([
      { path: "author", select: "username email" },
      { path: "category", select: "name" },
      { path: "tags", select: "name" }
    ]);

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    // req.post đã được set bởi middleware isPostOwner
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xoá bài viết thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
