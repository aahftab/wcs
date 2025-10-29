import { Router } from 'express';
import { body } from 'express-validator';
import { login, register, resetPassword } from '../controllers/authController.js';

const router = Router();

const usernameValidator = body('username').notEmpty().withMessage('Username is required');
const passwordValidator = body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long');
const roleValidator = body('role').notEmpty().withMessage('Role is required');

router.post('/register', [usernameValidator, passwordValidator, roleValidator], register);
router.post('/login', [usernameValidator, passwordValidator], login);
router.post(
  '/reset-password',
  [usernameValidator, body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters long')],
  resetPassword
);

export default router;
