import Comment from "../models/Comment.js";

export const getComments = async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId }).populate("user");
  res.json(comments);
};

export const createComment = async (req, res) => {
  const comment = new Comment({ ...req.body, user: req.user._id, post: req.params.postId });
  await comment.save();
  res.status(201).json(comment);
};

export const deleteComment = async (req, res) => {
  await Comment.findByIdAndDelete(req.params.id);
  res.json({ message: "Comment deleted" });
};
