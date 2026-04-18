/** Forum controller: posts and comments with moderation */
import ForumPost from '../models/forumPost.model.js';
import mongoose from 'mongoose';

export const listPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, q } = req.query;
    const filter = q ? { $or: [{ title: { $regex: q, $options: 'i' } }, { body: { $regex: q, $options: 'i' } }] } : {};
    const data = await ForumPost.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('user', 'name role');
    const total = await ForumPost.countDocuments(filter);
    res.json({ data, pagination: { total, page: Number(page), limit: Number(limit) } });
  } catch (e) { next(e); }
};

export const createPost = async (req, res, next) => {
  try {
    const p = await ForumPost.create({ title: req.body.title, body: req.body.body, user: req.user._id });
    res.status(201).json(p);
  } catch (e) { next(e); }
};

export const deletePost = async (req, res, next) => {
  try {
    const p = await ForumPost.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Post deleted' });
  } catch (e) { next(e); }
};

// Simple embedded comments approach on ForumPost
export const listComments = async (req, res, next) => {
  try {
    const p = await ForumPost.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Post not found' });
    res.json(p.comments || []);
  } catch (e) { next(e); }
};

export const addComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const comment = { _id: new mongoose.Types.ObjectId(), user: req.user._id, body: req.body.body, createdAt: new Date() };
    const p = await ForumPost.findByIdAndUpdate(id, { $push: { comments: comment } }, { new: true });
    if (!p) return res.status(404).json({ message: 'Post not found' });
    res.status(201).json(comment);
  } catch (e) { next(e); }
};
