import { Router } from 'express';
import protect from '../middleware/auth.js';
import { submitAttendance, getSummary } from '../controllers/attendanceController.js';

const router = Router();

router.post('/', protect, submitAttendance);
router.get('/summary', protect, getSummary);

export default router;
