import { Router } from 'express';
import { register, login } from '../controllers/authController.js';

const router = Router();

// Optional register for local testing / seeding
router.post('/register', register);
router.post('/login', login);

export default router;
