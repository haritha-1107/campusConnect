/** Auth controller: register, login, profile */
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1h' });

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role, department } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, password, role, department });
    res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department },
      token: genToken(user._id),
    });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await user.matchPassword(password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department },
      token: genToken(user._id),
    });
  } catch (err) { next(err); }
};

export const me = async (req, res, next) => {
  try {
    res.json({ user: req.user });
  } catch (err) { next(err); }
};

export const updateProfile = async (req, res, next) => {
  try {
    const updates = (({ name, department, password }) => ({ name, department, password }))(req.body);
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (updates.name !== undefined) user.name = updates.name;
    if (updates.department !== undefined) user.department = updates.department;
    if (updates.password) user.password = updates.password;
    await user.save();
    res.json({ message: 'Profile updated', user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department } });
  } catch (err) { next(err); }
};

import Registration from '../models/registration.model.js';

export const myRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({ user: req.user._id })
      .populate('event', 'title description date')
      .sort({ createdAt: -1 });
    res.json({ registrations });
  } catch (err) { next(err); }
};
