import express from 'express';
import { protect, requireLeader } from '../middleware/auth.js';
import {
  getActivities,
  getActivity,
  createActivity,
  updateActivity,
  deleteActivity,
  approveActivity,
  duplicateActivity,
} from '../controllers/activityController.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router.route('/')
  .get(getActivities)
  .post(createActivity);

router.route('/:id')
  .get(getActivity)
  .put(updateActivity)
  .delete(deleteActivity);

router.post('/:id/approve', requireLeader, approveActivity);
router.post('/:id/duplicate', duplicateActivity);

export default router;
