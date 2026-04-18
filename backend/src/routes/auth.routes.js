import { Router } from 'express';
import { login, register, me, updateProfile, myRegistrations } from '../controllers/auth.controller.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, me);
router.put('/me', protect, updateProfile);
router.get('/me/registrations', protect, myRegistrations);

export default router;
