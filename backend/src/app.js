import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import multer from 'multer';
import { uploadSongController, uploadPoster } from './controller/song.controller.js';
import authRoutes from './routes/auth.routes.js';
import songRoutes from './routes/songs.routes.js';
import path from 'path';

const app = express();
app.use(express.json());
app.use(cookieParser());

// Configure CORS
app.use(cors({
  origin: ['http://localhost:5173', 'http://192.168.29.81:5173'], // Vite default port
  credentials: true,
}));

// Create multer middleware for file uploads
const upload = multer({ storage: multer.memoryStorage() });

// Fix 2: Use consistent API prefix for all routes
app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);

// Fix 3: Add the direct poster upload endpoint
app.post('/api/songs/:id/poster', upload.single('file'), uploadPoster);

// Fix 4: Add health check endpoint
app.get('/api/ping', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// Fix 5: Add global error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'production' ? 'Server error' : err.message 
  });
});

export default app;


