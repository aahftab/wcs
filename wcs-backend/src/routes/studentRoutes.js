import { Router } from 'express';
import { body } from 'express-validator';
import { isAuthenticated } from '../middleware/auth.js';
import { hasRole } from '../middleware/roles.js';
import {
  getStudentProfile,
  createStudentProfile,
  updateStudentProfile,
  getDepartments,
  getHalls,
} from '../controllers/studentController.js';

const router = Router();

// Get departments and halls (public for authenticated users)
router.get('/departments', isAuthenticated, getDepartments);
router.get('/halls', isAuthenticated, getHalls);

// Student profile routes (only for students)
router.get('/profile', isAuthenticated, hasRole(['student']), getStudentProfile);

router.post(
  '/profile',
  isAuthenticated,
  hasRole(['student']),
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('enrollment_no').notEmpty().withMessage('Enrollment number is required'),
    body('department_id').isInt().withMessage('Valid department ID is required'),
    body('hall_id').isInt().withMessage('Valid hall ID is required'),
  ],
  createStudentProfile
);

router.put(
  '/profile',
  isAuthenticated,
  hasRole(['student']),
  [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('enrollment_no').optional().notEmpty().withMessage('Enrollment number cannot be empty'),
    body('department_id').optional().isInt().withMessage('Department ID must be a number'),
    body('hall_id').optional().isInt().withMessage('Hall ID must be a number'),
  ],
  updateStudentProfile
);

export default router;
