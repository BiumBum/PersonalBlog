import Tag from "../models/Tag.js";

export const getTags = async (req, res) => {
  const tags = await Tag.find();
  res.json(tags);
};

export const createTag = async (req, res) => {
  const tag = new Tag(req.body); // { name, slug }
  await tag.save();
  res.status(201).json(tag);
};

export const updateTag = async (req, res) => {
  const tag = await Tag.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!tag) return res.status(404).json({ message: "Tag not found" });
  res.json(tag);
};

export const deleteTag = async (req, res) => {
  const tag = await Tag.findByIdAndDelete(req.params.id);
  if (!tag) return res.status(404).json({ message: "Tag not found" });
  res.json({ message: "Tag deleted" });
};
