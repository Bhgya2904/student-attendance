import { Router } from 'express';
import protect from '../middleware/auth.js';
import { getStudents } from '../controllers/studentController.js';

const router = Router();

router.get('/', protect, getStudents);

export default router;
