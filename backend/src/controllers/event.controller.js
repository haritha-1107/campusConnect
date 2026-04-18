/** Event controller: CRUD + registration */
import Event from '../models/event.model.js';
import Registration from '../models/registration.model.js';

export const createEvent = async (req, res, next) => {
  try {
    const event = await Event.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(event);
  } catch (err) { next(err); }
};

export const listEvents = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, q } = req.query;
    const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
    const events = await Event.find(filter)
      .sort({ date: 1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('createdBy', 'name role');
    const total = await Event.countDocuments(filter);
    res.json({ data: events, pagination: { total, page: Number(page), limit: Number(limit) } });
  } catch (err) { next(err); }
};

export const getEvent = async (req, res, next) => {
  try {
    const ev = await Event.findById(req.params.id).populate('participants', 'name');
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    res.json(ev);
  } catch (err) { next(err); }
};

export const updateEvent = async (req, res, next) => {
  try {
    const ev = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    res.json(ev);
  } catch (err) { next(err); }
};

export const deleteEvent = async (req, res, next) => {
  try {
    const ev = await Event.findByIdAndDelete(req.params.id);
    if (!ev) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (err) { next(err); }
};

export const registerForEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const details = req.body?.details || undefined;
    await Registration.create({ event: id, user: req.user._id, details });
    await Event.findByIdAndUpdate(id, { $addToSet: { participants: req.user._id } });
    res.status(201).json({ message: 'Registered' });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Already registered' });
    next(err);
  }
};
