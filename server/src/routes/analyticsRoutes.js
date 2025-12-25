import express from 'express';
import { protect, requireLeader } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(requireLeader);

router.get('/dashboard', (req, res) => {
  res.status(200).json({ 
    status: 'success', 
    data: { 
      totalActivities: 0,
      totalSpent: 0,
      activeCommittees: 0,
    } 
  });
});

router.get('/reports', (req, res) => {
  res.status(200).json({ status: 'success', data: { reports: [] } });
});

export default router;
