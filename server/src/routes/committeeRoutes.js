import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', (req, res) => {
  res.status(200).json({ status: 'success', data: { committees: [] } });
});

export default router;
