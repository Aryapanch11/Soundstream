import express from 'express';
import { registerUser, loginUser } from "../controller/auth.controller.js";
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public auth routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected route for validation
router.get('/me', authMiddleware, (req, res) => {
  res.status(200).json({
    message: 'Authentication valid',
    user: req.user
  });
});

// Logout route (client-side)
router.post('/logout', (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
});

export default router;
