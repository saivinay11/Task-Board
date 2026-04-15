import express from 'express';
import { submitReport, getReports } from '../controllers/reportController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Route to submit a daily report
router.post('/submit', authenticate, submitReport);

// Route to get all reports for the authenticated user
router.get('/', authenticate, getReports);

export default router;