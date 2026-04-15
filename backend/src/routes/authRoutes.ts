import { Router } from 'express';
import { register, login, forgotPassword, resetPassword } from '../controllers/authController';
import { validateRegistration, validateLogin, validatePasswordReset } from '../utils/validation';

const router = Router();

// Registration route
router.post('/register', validateRegistration, register);

// Login route
router.post('/login', validateLogin, login);

// Forgot password route
router.post('/forgot-password', validatePasswordReset, forgotPassword);

// Reset password route
router.post('/reset-password/:token', resetPassword);

export default router;