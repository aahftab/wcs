import { Router } from 'express';
import { USER_ROLES } from '../constants/roles.js';
import { upload } from '../config/multer.js';
import {
  activateApplication,
  approveApplication,
  listCcQueue,
  listDepartmentQueue,
  listProvostQueue,
  listStudentApplications,
  rejectApplication,
  submitApplication,
  verifyApplication,
} from '../controllers/applicationController.js';
import { isAuthenticated } from '../middleware/auth.js';
import { hasRole } from '../middleware/roles.js';

const router = Router();

router.post(
  '/',
  isAuthenticated,
  hasRole(USER_ROLES.STUDENT),
  upload.single('fee_receipt'),
  submitApplication
);

router.get('/student', isAuthenticated, hasRole([USER_ROLES.STUDENT]), listStudentApplications);
router.get(
  '/provost/queue',
  isAuthenticated,
  hasRole([USER_ROLES.PROVOST_STAFF, USER_ROLES.PROVOST_ADMIN]),
  listProvostQueue
);
router.get(
  '/department/queue',
  isAuthenticated,
  hasRole([USER_ROLES.DEPT_STAFF, USER_ROLES.DEPT_ADMIN]),
  listDepartmentQueue
);
router.get(
  '/cc/queue',
  isAuthenticated,
  hasRole([USER_ROLES.CC_STAFF, USER_ROLES.CC_ADMIN]),
  listCcQueue
);

router.put(
  '/:id/verify',
  isAuthenticated,
  hasRole([
    USER_ROLES.PROVOST_STAFF,
    USER_ROLES.PROVOST_ADMIN,
    USER_ROLES.DEPT_STAFF,
    USER_ROLES.DEPT_ADMIN,
    USER_ROLES.CC_STAFF,
    USER_ROLES.CC_ADMIN
  ]),
  verifyApplication
);

router.put(
  '/:id/approve',
  isAuthenticated,
  hasRole([USER_ROLES.PROVOST_ADMIN, USER_ROLES.DEPT_ADMIN]),
  approveApplication
);

router.put(
  '/:id/reject',
  isAuthenticated,
  hasRole([USER_ROLES.PROVOST_ADMIN, USER_ROLES.DEPT_ADMIN, USER_ROLES.CC_ADMIN]),
  rejectApplication
);

router.put(
  '/:id/activate',
  isAuthenticated,
  hasRole([USER_ROLES.CC_STAFF, USER_ROLES.CC_ADMIN]),
  activateApplication
);

export default router;
