import { Router } from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import { createEvent, listEvents, getEvent, updateEvent, deleteEvent, registerForEvent } from '../controllers/event.controller.js';

const router = Router();

router.get('/', listEvents);
router.get('/:id', getEvent);

router.post('/', protect, requireRole('faculty', 'admin'), createEvent);
router.put('/:id', protect, requireRole('faculty', 'admin'), updateEvent);
router.delete('/:id', protect, requireRole('admin'), deleteEvent);

router.post('/:id/register', protect, requireRole('student'), registerForEvent);

export default router;
