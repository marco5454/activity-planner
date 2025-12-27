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
  uploadActivityDocument,
  deleteActivityDocument,
} from '../controllers/activityController.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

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

// File upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.resolve(process.cwd(), 'uploads', 'activities', req.params.id);
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9-_]/g, '_');
    cb(null, `${base}-${Date.now()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.docx', '.xlsx', '.jpg', '.jpeg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true); else cb(new Error('Invalid file type'));
  }
});

// Document upload and delete
router.post('/:id/documents', upload.array('files', 5), uploadActivityDocument);
router.delete('/:id/documents/:docId', deleteActivityDocument);

export default router;
