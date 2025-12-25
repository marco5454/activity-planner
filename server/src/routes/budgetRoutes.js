import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', (req, res) => {
  res.status(200).json({ status: 'success', data: { budgets: [] } });
});

router.get('/organization/:org', (req, res) => {
  res.status(200).json({ status: 'success', data: { budget: {} } });
});

router.post('/expense', (req, res) => {
  res.status(201).json({ status: 'success', data: { expense: {} } });
});

export default router;
