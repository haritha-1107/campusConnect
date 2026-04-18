import { Router } from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import { stats, listUsers, updateUserRole, deleteUser } from '../controllers/admin.controller.js';

const router = Router();

router.use(protect, requireRole('admin'));
router.get('/stats', stats);
router.get('/users', listUsers);
router.patch('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

export default router;
