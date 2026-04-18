import { Router } from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import { listClubs, createClub, getClub, joinClub } from '../controllers/club.controller.js';

const router = Router();

router.get('/', listClubs);
router.get('/:id', getClub);
router.post('/', protect, requireRole('admin'), createClub);
router.post('/:id/join', protect, requireRole('student'), joinClub);

export default router;
