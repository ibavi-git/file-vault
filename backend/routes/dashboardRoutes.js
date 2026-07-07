import express from 'express';
import { dashboardStats } from '../controllers/fileController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, dashboardStats);

export default router;
