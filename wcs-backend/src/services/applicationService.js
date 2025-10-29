import { Op } from 'sequelize';
import { APPLICATION_STATUS } from '../constants/applicationStatus.js';
import { USER_ROLES } from '../constants/roles.js';
import { Application } from '../models/application.js';
import { CcStaff } from '../models/ccStaff.js';
import { Department } from '../models/department.js';
import { DepartmentStaff } from '../models/departmentStaff.js';
import { Hall } from '../models/hall.js';
import { ProvostStaff } from '../models/provostStaff.js';
import { Student } from '../models/student.js';

const studentIncludes = [
  {
    model: Student,
    include: [
      { model: Hall },
      { model: Department },
    ],
  },
];

export const createApplication = async ({ userId, feeReceiptUrl }) => {
  const student = await Student.findOne({ where: { user_id: userId } });

  if (!student) {
    throw new Error('Student profile not found');
  }

  return Application.create({
    student_id: student.student_id,
    status: APPLICATION_STATUS.PENDING_PROVOST_VERIFICATION,
    fee_receipt_url: feeReceiptUrl,
  });
};

export const getStudentApplications = async ({ userId }) => {
  const student = await Student.findOne({ where: { user_id: userId } });
  if (!student) {
    throw new Error('Student profile not found');
  }

  return Application.findAll({
    where: { student_id: student.student_id },
    order: [['submission_date', 'DESC']],
  });
};

export const getProvostQueue = async ({ userId }) => {
  const staff = await ProvostStaff.findOne({ where: { user_id: userId } });
  if (!staff) {
    throw new Error('Provost staff profile not found');
  }

  return Application.findAll({
    include: studentIncludes,
    where: {
      status: {
        [Op.in]: [
          APPLICATION_STATUS.PENDING_PROVOST_VERIFICATION,
          APPLICATION_STATUS.PENDING_PROVOST_APPROVAL,
        ],
      },
    },
    order: [['submission_date', 'ASC']],
  }).then((applications) =>
    applications.filter((app) => app.Student?.hall_id === staff.hall_id)
  );
};

export const getDepartmentQueue = async ({ userId }) => {
  const staff = await DepartmentStaff.findOne({ where: { user_id: userId } });
  if (!staff) {
    throw new Error('Department staff profile not found');
  }

  return Application.findAll({
    include: studentIncludes,
    where: {
      status: {
        [Op.in]: [
          APPLICATION_STATUS.PENDING_DEPT_VERIFICATION,
          APPLICATION_STATUS.PENDING_DEPT_APPROVAL,
        ],
      },
    },
    order: [['submission_date', 'ASC']],
  }).then((applications) =>
    applications.filter((app) => app.Student?.department_id === staff.department_id)
  );
};

export const getCcQueue = async () => {
  return Application.findAll({
    include: studentIncludes,
    where: {
      status: {
        [Op.in]: [APPLICATION_STATUS.PENDING_CC_ACTIVATION],
      },
    },
    order: [['submission_date', 'ASC']],
  });
};

export const getApplicationById = async (id) => {
  const application = await Application.findByPk(id, {
    include: studentIncludes,
  });
  if (!application) {
    throw new Error('Application not found');
  }
  return application;
};

export const handleVerification = async ({ application, user }) => {
  switch (user.role) {
    case USER_ROLES.PROVOST_STAFF:
    case USER_ROLES.PROVOST_ADMIN: {
      const staff = await ProvostStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('Provost staff profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.PENDING_PROVOST_APPROVAL,
        provost_verified_by: staff.staff_id,
      });
      break;
    }
    case USER_ROLES.DEPT_STAFF:
    case USER_ROLES.DEPT_ADMIN: {
      const staff = await DepartmentStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('Department staff profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.PENDING_DEPT_APPROVAL,
        dept_verified_by: staff.staff_id,
      });
      break;
    }
    case USER_ROLES.CC_STAFF:
    case USER_ROLES.CC_ADMIN: {
      const staff = await CcStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('CC staff profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.PENDING_CC_ACTIVATION,
        cc_verified_by: staff.staff_id,
      });
      break;
    }
    default:
      throw new Error('Role not permitted for verification');
  }

  return application.reload();
};

export const handleApproval = async ({ application, user }) => {
  switch (user.role) {
    case USER_ROLES.PROVOST_ADMIN: {
      const staff = await ProvostStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('Provost admin profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.PENDING_DEPT_VERIFICATION,
        provost_approved_by: staff.staff_id,
      });
      break;
    }
    case USER_ROLES.DEPT_ADMIN: {
      const staff = await DepartmentStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('Department admin profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.PENDING_CC_ACTIVATION,
        dept_approved_by: staff.staff_id,
      });
      break;
    }
    default:
      throw new Error('Role not permitted for approval');
  }

  return application.reload();
};

export const handleRejection = async ({ application, user, reason }) => {
  switch (user.role) {
    case USER_ROLES.PROVOST_ADMIN: {
      const staff = await ProvostStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('Provost admin profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.REJECTED,
        provost_approved_by: staff.staff_id,
        rejection_reason: reason,
      });
      break;
    }
    case USER_ROLES.DEPT_ADMIN: {
      const staff = await DepartmentStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('Department admin profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.REJECTED,
        dept_approved_by: staff.staff_id,
        rejection_reason: reason,
      });
      break;
    }
    case USER_ROLES.CC_ADMIN: {
      const staff = await CcStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('CC admin profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.REJECTED,
        cc_continued_by: staff.staff_id,
        rejection_reason: reason,
      });
      break;
    }
    default:
      throw new Error('Role not permitted to reject');
  }

  return application.reload();
};

export const handleActivation = async ({ application, user }) => {
  switch (user.role) {
    case USER_ROLES.CC_STAFF:
    case USER_ROLES.CC_ADMIN: {
      const staff = await CcStaff.findOne({ where: { user_id: user.id } });
      if (!staff) {
        throw new Error('CC staff profile not found');
      }
      await application.update({
        status: APPLICATION_STATUS.COMPLETED,
        cc_continued_by: staff.staff_id,
      });
      break;
    }
    default:
      throw new Error('Role not permitted to activate');
  }

  return application.reload();
};
