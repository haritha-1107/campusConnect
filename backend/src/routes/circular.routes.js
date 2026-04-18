import { Router } from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import { listCirculars, createCircular, updateCircular, deleteCircular } from '../controllers/circular.controller.js';

const router = Router();

router.get('/', listCirculars);
router.post('/', protect, requireRole('admin'), createCircular);
router.put('/:id', protect, requireRole('admin'), updateCircular);
router.delete('/:id', protect, requireRole('admin'), deleteCircular);

export default router;
