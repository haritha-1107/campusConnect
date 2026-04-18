import { Router } from 'express';
import { protect, requireRole } from '../middleware/authMiddleware.js';
import { listPosts, createPost, deletePost, listComments, addComment } from '../controllers/forum.controller.js';

const router = Router();

router.get('/posts', listPosts);
router.post('/posts', protect, createPost);
router.delete('/posts/:id', protect, requireRole('admin'), deletePost);
router.get('/posts/:id/comments', listComments);
router.post('/posts/:id/comments', protect, addComment);

export default router;
