/** Announcement controller: CRUD */
import Announcement from '../models/announcement.model.js';

export const createAnnouncement = async (req, res, next) => {
  try {
    const ann = await Announcement.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(ann);
  } catch (err) { next(err); }
};

export const listAnnouncements = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, q } = req.query;
    const filter = q ? { $or: [ { title: { $regex: q, $options: 'i' } }, { message: { $regex: q, $options: 'i' } } ] } : {};
    const anns = await Announcement.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('postedBy', 'name role');
    const total = await Announcement.countDocuments(filter);
    res.json({ data: anns, pagination: { total, page: Number(page), limit: Number(limit) } });
  } catch (err) { next(err); }
};

export const deleteAnnouncement = async (req, res, next) => {
  try {
    const ann = await Announcement.findByIdAndDelete(req.params.id);
    if (!ann) return res.status(404).json({ message: 'Announcement not found' });
    res.json({ message: 'Announcement deleted' });
  } catch (err) { next(err); }
};
