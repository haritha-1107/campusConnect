import { Router } from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import { createAnnouncement, listAnnouncements, deleteAnnouncement } from '../controllers/announcement.controller.js';

const router = Router();

router.get('/', listAnnouncements);
router.post('/', protect, requireRole('admin'), createAnnouncement);
router.delete('/:id', protect, requireRole('admin'), deleteAnnouncement);

export default router;
