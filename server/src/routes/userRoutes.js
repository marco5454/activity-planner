import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// User profile routes
router.get('/profile', (req, res) => {
  res.status(200).json({ status: 'success', data: { user: req.user } });
});

router.put('/profile', async (req, res) => {
  try {
    const updates = req.body;
    Object.assign(req.user, updates);
    await req.user.save();
    res.status(200).json({ status: 'success', data: { user: req.user } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all users (leader only)
router.get('/', (req, res) => {
  res.status(200).json({ status: 'success', data: { users: [] } });
});

export default router;
