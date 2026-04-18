/** Circulars controller: CRUD with PDF attachment */
import Circular from '../models/circular.model.js';

export const listCirculars = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, dept, q } = req.query;
    const filter = {};
    if (dept && dept !== 'ALL') filter.department = dept;
    if (q) filter.$or = [{ title: { $regex: q, $options: 'i' } }, { description: { $regex: q, $options: 'i' } }];
    const data = await Circular.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('postedBy', 'name role');
    const total = await Circular.countDocuments(filter);
    res.json({ data, pagination: { total, page: Number(page), limit: Number(limit) } });
  } catch (e) { next(e); }
};

export const createCircular = async (req, res, next) => {
  try {
    const payload = { title: req.body.title, description: req.body.description, department: req.body.department || 'ALL', postedBy: req.user._id };
    if (req.body.attachment) payload.attachment = req.body.attachment;
    const c = await Circular.create(payload);
    res.status(201).json(c);
  } catch (e) { next(e); }
};

export const updateCircular = async (req, res, next) => {
  try {
    const c = await Circular.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!c) return res.status(404).json({ message: 'Circular not found' });
    res.json(c);
  } catch (e) { next(e); }
};

export const deleteCircular = async (req, res, next) => {
  try {
    const c = await Circular.findByIdAndDelete(req.params.id);
    if (!c) return res.status(404).json({ message: 'Circular not found' });
    res.json({ message: 'Circular deleted' });
  } catch (e) { next(e); }
};
