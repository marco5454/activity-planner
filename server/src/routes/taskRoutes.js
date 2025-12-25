import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', (req, res) => {
  res.status(200).json({ status: 'success', data: { tasks: [] } });
});

router.post('/', (req, res) => {
  res.status(201).json({ status: 'success', data: { task: {} } });
});

router.put('/:id', (req, res) => {
  res.status(200).json({ status: 'success', data: { task: {} } });
});

export default router;
