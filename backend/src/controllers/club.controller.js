/** Clubs controller: list, create (admin), get, join (student) */
import Club from '../models/club.model.js';
import ClubMembership from '../models/clubMembership.model.js';

export const listClubs = async (req, res, next) => {
  try {
    const clubs = await Club.find().sort({ createdAt: -1 }).populate('facultyIncharge', 'name email');
    res.json(clubs);
  } catch (e) { next(e); }
};

export const createClub = async (req, res, next) => {
  try {
    const club = await Club.create({ ...req.body });
    res.status(201).json(club);
  } catch (e) { next(e); }
};

export const getClub = async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id).populate('facultyIncharge', 'name email');
    if (!club) return res.status(404).json({ message: 'Club not found' });
    res.json(club);
  } catch (e) { next(e); }
};

export const joinClub = async (req, res, next) => {
  try {
    const { id } = req.params;
    const details = req.body?.details || undefined;
    await ClubMembership.create({ club: id, student: req.user._id, details });
    res.status(201).json({ message: 'Joined club' });
  } catch (e) {
    if (e.code === 11000) return res.status(400).json({ message: 'Already a member' });
    next(e);
  }
};
