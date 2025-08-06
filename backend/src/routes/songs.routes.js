import express from 'express';
import multer from 'multer';
import { 
  uploadSongController, 
  uploadPoster, 
  getAllSongs, 
  getSongById, 
  searchSongs,
  getUserSongs
} from '../controller/song.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// All routes require authentication
router.get('/', authMiddleware, getAllSongs);
router.get('/search', authMiddleware, searchSongs);
router.get('/:id', authMiddleware, getSongById);

// File upload routes
router.post('/upload', authMiddleware, upload.single('file'), uploadSongController);
router.post('/:id/poster', authMiddleware, upload.single('file'), uploadPoster);
router.get('/user/uploads', authMiddleware, getUserSongs);

export default router;
