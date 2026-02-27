import express from 'express';
import { addBookmark, getBookmarks, removeBookmark } from '../controllers/alertController.js';
import authMiddleware from '../utils/authMiddleware.js';

const router = express.Router();

router.post('/bookmark', authMiddleware, addBookmark);
router.get('/bookmarks', authMiddleware, getBookmarks);
router.delete('/bookmark/:productId', authMiddleware, removeBookmark);

export default router;
